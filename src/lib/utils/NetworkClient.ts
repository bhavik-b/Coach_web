import { ACCESS_TOKEN, COMMON_API_TIMEOUT, PAYMENT_TERMINAL_READ_CARD, PAYMENT_TERMINAL_SEND_CANCEL, REVOKE_PATH, TRANSACTION_ERROR } from '@/lib/utils/constant'
import { setInitialStorageState } from '@/lib/utils/functions'
import { appRoutes } from '@/lib/utils/routes'
import { translation } from '@/lib/utils/translations'
import { getEnv } from '@/lib/utils/config'
import TokenManager from '@/store/TokenManager'
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import Cookies from 'js-cookie'

interface apiHeaders {
  Accept: string
  [key: string]: string
}

class NetworkClient {
  private service: AxiosInstance
  private cancelTokens: Map<string, import('axios').CancelTokenSource> = new Map()
  private isApi1Pending: boolean = false
  private isRefreshing: boolean = false
  private failedQueue: {
    resolve: (token: string) => void
    reject: (error: AxiosError | Error | null) => void
  }[] = []

  constructor() {
    const service: AxiosInstance = axios.create({
      timeout: COMMON_API_TIMEOUT,
    })

    service.interceptors.response.use(this.handleSuccess, this.handleError)

    service.interceptors.request.use(async (config) => {
      const token = Cookies.get(ACCESS_TOKEN)
      if (token) {
        config.headers['Authorization'] = 'Bearer ' + token
      }

      const baseUrl = getEnv('VITE_API_BASE_URL') || 'https://spalink-backend.onrender.com'
      config.baseURL = baseUrl
      return config
    })

    this.service = service
  }

  private createCancelTokenForPath(path: string) {
    if (this.cancelTokens.has(path)) {
      const cancelTokenSource = this.cancelTokens.get(path)
      if (cancelTokenSource) {
        cancelTokenSource.cancel(TRANSACTION_ERROR)
      }
    }
    const newCancelTokenSource = axios.CancelToken.source()
    this.cancelTokens.set(path, newCancelTokenSource)
    return newCancelTokenSource.token
  }

  handleSuccess(response: AxiosResponse) {
    return response
  }

  processQueue(error: Error | AxiosError | null, token: string | null = null) {
    this.failedQueue.forEach((prom) => {
      if (token) {
        prom.resolve(token)
      } else {
        prom.reject(error)
      }
    })
    this.failedQueue = []
  }

  handleError = async (error: AxiosError): Promise<AxiosResponse> => {
    const originalRequest = error.config

    if (error.response && error.response.status === 401) {
      const baseUrl = getEnv('VITE_API_BASE_URL') || ''
      if (`${baseUrl}${translation.STORE_AUTHORIZATION}` === error.request?.responseURL) {
        setInitialStorageState()
        window.location.href = appRoutes.login
        return Promise.reject(error)
      }

      if (!this.isRefreshing) {
        this.isRefreshing = true
        const oldAccessToken = Cookies.get(ACCESS_TOKEN)

        if (oldAccessToken) {
          return new Promise<AxiosResponse>((resolve, reject) => {
            TokenManager.refreshToken()
              .then((tokenResponse) => {
                const newAccessToken = tokenResponse
                if (newAccessToken) {
                  this.processQueue(null, newAccessToken)

                  if (originalRequest) {
                    originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`
                    if (originalRequest.url?.includes(REVOKE_PATH)) {
                      originalRequest.data = {
                        accessToken: newAccessToken,
                      }
                    }
                    resolve(this.service(originalRequest))
                  } else {
                    reject(new Error(translation.ORIGINAL_REQUEST_MISSING))
                  }
                } else {
                  reject(new Error(translation.NEW_ACCESS_TOKEN_MISSING))
                }
              })
              .catch((refreshError) => {
                this.processQueue(refreshError, null)
                setInitialStorageState()
                window.location.href = appRoutes.login
                reject(refreshError)
              })
              .finally(() => {
                this.isRefreshing = false
              })
          })
        } else {
          setInitialStorageState()
          window.location.href = appRoutes.login
          return Promise.reject(new Error(translation.NO_ACCESS_TOKEN_AVAILABLE))
        }
      } else {
        return new Promise<string>((resolve, reject) => {
          this.failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            if (originalRequest) {
              originalRequest.headers['Authorization'] = 'Bearer ' + token
              return this.service(originalRequest)
            } else {
              return Promise.reject(new Error(translation.ORIGINAL_REQUEST_IS_MISSING))
            }
          })
          .catch((err) => {
            return Promise.reject(err)
          })
      }
    }

    return Promise.reject(error)
  }

  async refreshAccessToken(accessToken: string, timeout?: number): Promise<AxiosResponse> {
    const baseUrl = getEnv('VITE_API_BASE_URL') || ''
    return axios.post(`${baseUrl}auth/refresh`, { accessToken }, {
      withCredentials: true,
      timeout: timeout || COMMON_API_TIMEOUT,
    })
  }

  async get(path: string, headers?: apiHeaders, timeout?: number, config?: AxiosRequestConfig) {
    return this.service
      .get(path, {
        headers,
        timeout: timeout || this.service.defaults.timeout,
        ...config,
      })
      .then((response: AxiosResponse) => response)
  }

  async patch<T>(path: string, payload: T, headers?: apiHeaders, timeout?: number, config?: AxiosRequestConfig) {
    return this.service
      .request({
        method: 'PATCH',
        url: path,
        responseType: 'json',
        data: payload,
        headers: headers,
        timeout: timeout || this.service.defaults.timeout,
        ...config,
      })
      .then((response: AxiosResponse) => response)
  }

  async post<T>(path: string, payload: T, headers?: apiHeaders, timeout?: number, config?: AxiosRequestConfig) {
    let cancelToken
    if (path.includes(PAYMENT_TERMINAL_READ_CARD)) {
      cancelToken = this.createCancelTokenForPath(PAYMENT_TERMINAL_READ_CARD)
      this.isApi1Pending = true
    }
    return this.service
      .request({
        method: 'POST',
        url: path,
        responseType: 'json',
        data: payload,
        headers: headers,
        timeout: timeout || this.service.defaults.timeout,
        cancelToken,
        ...config,
      })
      .then((response: AxiosResponse) => {
        if (path.includes(PAYMENT_TERMINAL_READ_CARD)) {
          this.isApi1Pending = false
        }
        if (path.includes(PAYMENT_TERMINAL_SEND_CANCEL) && this.isApi1Pending) {
          const cancelTokenSource = this.cancelTokens.get(PAYMENT_TERMINAL_READ_CARD)
          if (cancelTokenSource) {
            cancelTokenSource.cancel(TRANSACTION_ERROR)
            this.isApi1Pending = false
          }
        }

        return response
      })
  }

  async delete<T = unknown>(path: string, payload?: T, headers?: apiHeaders, timeout?: number, config?: AxiosRequestConfig) {
    return this.service
      .request({
        method: 'DELETE',
        url: path,
        responseType: 'json',
        data: payload,
        headers: headers,
        timeout: timeout || this.service.defaults.timeout,
        ...config,
      })
      .then((response: AxiosResponse) => response)
  }

  async put<T>(path: string, payload: T, headers?: apiHeaders, timeout?: number, config?: AxiosRequestConfig) {
    return this.service
      .request({
        method: 'PUT',
        url: path,
        responseType: 'json',
        data: payload,
        headers: headers,
        timeout: timeout || this.service.defaults.timeout,
        ...config,
      })
      .then((response: AxiosResponse) => response)
  }
}

const networkClient = new NetworkClient()
export default networkClient
