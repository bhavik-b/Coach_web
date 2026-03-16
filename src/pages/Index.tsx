import IconCalendar from '@/assets/Icon/IconCalendar'
import IconSearch from '@/assets/Icon/IconSearch'
import { InvitedClient } from '@/components/AddClient/types'
import { Button } from '@/components/core/Button/Button'
import { ClientCard } from '@/components/core/Cards/ClientCard'
import { ClientRole, ClientStatus, ClientStatusCard } from '@/components/core/Cards/ClientStatusCard'
import CoachVideoCard from '@/components/core/Cards/CoachVideoCard'
import { ActiveClientsContent, ClientsAtRiskContent, GoalVelocityContent, MoltEarningsContent, OverviewCard, PlanComplianceContent } from '@/components/core/Cards/OverviewCard'
import ProfileCompletionCard from '@/components/core/Cards/ProfileCompletionCard'
import { AddClientModal } from '@/components/core/PopupModal/AddClientModal'
import { SessionDetailsModal, SessionDetailsModalProps } from '@/components/core/PopupModal/SessionDetailsModal'
import Switch from '@/components/core/Switch/Switch'
import { TabList } from '@/components/core/Tabs/TabList'
import { SearchClientsModal } from '@/components/layouts/SearchClientsModal'
import { SendNudgeModal } from '@/components/layouts/SendNudgeModal'
import { ModuleContext } from '@/lib/context/ModuleContext'
import { useGetClientsQuery } from '@/lib/hooks/queries/useGetClientsQuery'
import { data, MOCK_CLIENTS } from '@/lib/utils/constant'
import { CommonAjaxProps, JsonObject } from '@/types/commonAjax.types'
import { CommonCrudApi, CommonCrudStateGeneric, CrudHandler } from '@/types/commonCrud.types'
import { createColumnHelper, getCoreRowModel, getPaginationRowModel, Table, useReactTable } from '@tanstack/react-table'
import { Store } from '@tanstack/store'
import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const columnHelper = createColumnHelper<(typeof data)[0]>()

const formatDate = (dateStr?: string) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
}

const columns = [
  columnHelper.accessor('id', { header: 'ID' }),
  columnHelper.accessor('firstName', { header: 'First Name' }),
  columnHelper.accessor('lastName', { header: 'Last Name' }),
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('phone', { header: 'Phone' }),
]

const Index = () => {
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 5,
        pageIndex: 0,
      },
    },
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const initialType = searchParams.get('type') || 'All'
  const [activeTab, setActiveTab] = useState<string>(initialType)
  const [timeTab, setTimeTab] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily')

  const initialPage = Number(searchParams.get('page')) || 1
  const [currentPage, setCurrentPage] = useState(initialPage)
  const pageSize = 10

  const { data: clientList } = useGetClientsQuery({
    page: currentPage,
    limit: pageSize,
    type: activeTab === 'All' ? undefined : activeTab,
  })

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    setSearchParams((prev) => {
      prev.set('page', page.toString())
      return prev
    })
  }

  const handleTabChange = (type: string) => {
    setActiveTab(type)
    setCurrentPage(1) // Reset to page 1 on filter change
    setSearchParams((prev) => {
      prev.set('type', type)
      prev.set('page', '1')
      return prev
    })
  }

  // Sync state if URL changes (e.g., back button)
  useEffect(() => {
    const pageFromUrl = Number(searchParams.get('page')) || 1
    const typeFromUrl = searchParams.get('type') || 'All'

    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl)
    }
    if (typeFromUrl !== activeTab) {
      setActiveTab(typeFromUrl)
    }
  }, [searchParams, activeTab, currentPage])
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)
  const [isNudgeModalOpen, setIsNudgeModalOpen] = useState(false)
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false)
  const [isDetailed, setIsDetailed] = useState(false)
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false)
  const [selectedSessionClient, setSelectedSessionClient] = useState<InvitedClient | null>(null)
  const [selectedNudgeClientId, setSelectedNudgeClientId] = useState<string | null>(null)

  const timeTabs = [
    { id: 'Daily', label: 'Daily' },
    { id: 'Weekly', label: 'Weekly' },
    { id: 'Monthly', label: 'Monthly' },
  ]

  // Mock API context
  const api: CommonCrudApi<JsonObject> = useMemo(() => {
    return {
      apiName: 'demo-api',
      apiUrl: '/demo',
      pageTitle: 'Demo Table',
      AjaxApi: async <TResponse,>(arg: CommonAjaxProps<JsonObject, TResponse>): Promise<TResponse> => {
        console.log('Mock Ajax Call:', arg)
        return { success: true, data: [] } as unknown as TResponse
      },
      crudApi: {
        formCrud: { action_alias: 'record' },
        tableCrud: { action_alias: 'record' },
        crudHandler: {} as unknown as CrudHandler<JsonObject>,
        queryKeys: {
          submitHandlerKey: ['demo-submit'],
          dataHandlerKey: ['demo-data'],
          selectedRecordHandlerKey: ['demo-selected'],
          deleteRecordHandlerKey: ['demo-delete'],
        },
      },
      moduleRef: {
        tableRef: table as unknown as Table<JsonObject>,
        filterFormRef: null,
      },
      moduleState: new Store<CommonCrudStateGeneric<JsonObject>>({
        apiName: 'demo-api',
        commonCrud: {},
        filterShow: false,
        data: { totalRecords: data.length },
      }),
      reducers: {},
      actions: {},
    }
  }, [table])

  const clientTabs = [
    { id: 'All', label: 'All Clients' },
    { id: 'Lead', label: 'Leads' },
    { id: 'Clients', label: 'Clients' },
  ]

  const handleOpenNudgeModal = (clientId: string) => {
    setSelectedNudgeClientId(clientId)
    setIsNudgeModalOpen(true)
  }

  const selectedClientData = useMemo(() => {
    return MOCK_CLIENTS.find((c) => c.id === selectedNudgeClientId) || null
  }, [selectedNudgeClientId])

  const handleOpenSessionModal = (client: InvitedClient) => {
    setSelectedSessionClient(client)
    setIsSessionModalOpen(true)
  }

  const sessionInitialData: SessionDetailsModalProps['initialData'] = useMemo(() => {
    if (!selectedSessionClient) return undefined
    return {
      type: (selectedSessionClient.mode?.toLowerCase() as import('@/components/core/PopupModal/SessionDetailsModal').SessionType) || 'online',
      durationMonths: selectedSessionClient.subscription?.number_of_month?.toString(),
      startDate: formatDate(selectedSessionClient.subscription?.start_date),
      totalSessions: selectedSessionClient.session_package?.total_sessions?.toString(),
      sessionsLeft: selectedSessionClient.session_package?.sessions_left?.toString(),
    }
  }, [selectedSessionClient])

  return (
    <ModuleContext.Provider value={api}>
      <div className="mb-10 flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <CoachVideoCard />
        </div>
        <div className="flex-1">
          <ProfileCompletionCard />
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#111624] mb-4">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
          <OverviewCard title="Plan Compliance" value="--" subtitle="Total Compliance">
            <PlanComplianceContent stepsPercent="--" foodPercent="--" dataSyncPercent="--" />
          </OverviewCard>

          <OverviewCard title="Goal Velocity" value="--" subtitle="Goal Velocity">
            <GoalVelocityContent needChangesCount="--" />
          </OverviewCard>

          <OverviewCard title="Active Clients" value="--" subtitle="Total Clients">
            <ActiveClientsContent activeCount="--" inactiveCount="--" leadsCount="--" />
          </OverviewCard>

          <OverviewCard title="Clients at Risk" value="--">
            <ClientsAtRiskContent highRiskCount="--" mediumRiskCount="--" stableCount="--" />
          </OverviewCard>

          <OverviewCard title="Molt Earnings" value="--" subtitle="Molt Earnings" isDark>
            <MoltEarningsContent percentChange="--" />
          </OverviewCard>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 flex-wrap w-full xl:w-auto">
            <h2 className="text-xl font-bold text-[#111624]">Clients ({clientList?.data?.list?.length || 0})</h2>
            <div className="relative flex-1 md:w-[300px] md:flex-none">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconSearch className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search clients..."
                readOnly
                disabled
                onClick={() => setIsSearchModalOpen(true)}
                onFocus={() => setIsSearchModalOpen(true)}
                className="w-full h-[38px] pl-9 pr-4 rounded-lg border border-gray-200 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow bg-white cursor-not-allowed opacity-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 xl:ml-auto w-full xl:w-auto overflow-x-auto pb-2 xl:pb-0 hide-scrollbar">
            <TabList
              tabs={timeTabs}
              activeTab={timeTab}
              onChange={setTimeTab as (tabId: string) => void}
              disabled={true}
              outerClassName="flex-none !gap-2 pb-0 sm:pb-0 h-[38px] items-center"
              buttonClassName="px-4 py-1.5 h-full text-sm font-semibold shadow-sm focus:ring-0 rounded-lg border border-gray-200"
            />

            <button disabled className="flex items-center justify-center gap-2 h-[38px] px-4 border border-gray-200 bg-white rounded-lg text-sm font-semibold text-[#111624] opacity-50 cursor-not-allowed flex-none">
              Thu, Oct 24 <IconCalendar className="w-4 h-4 text-gray-400" />
            </button>

            <div className="flex items-center gap-2 flex-none h-[38px] px-4 border border-gray-200 rounded-full bg-white shadow-sm opacity-50">
              <span className="text-sm font-semibold text-[#111624]">Detailed</span>
              <Switch checked={isDetailed} onChange={setIsDetailed} disabled={true} />
            </div>

            <Button
              variant="light"
              outline
              className="h-[38px] px-4 font-semibold text-sm border-gray-200 bg-white text-[#111624] hover:bg-gray-50 flex-none gap-2 flex items-center rounded-full shadow-sm"
              onClick={() => setIsAddClientModalOpen(true)}
            >
              Client <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <TabList tabs={clientTabs} activeTab={activeTab} onChange={handleTabChange} outerClassName="mb-6" />

        {!isDetailed ? (
          /* ── Detailed / Status view ── */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {(clientList?.data?.list || []).map((client) => (
              <ClientStatusCard
                key={client._id}
                id={client._id}
                name={
                  client.invitee?.first_name
                    ? `${client.invitee.first_name} ${client.invitee.last_name || ''}`.trim()
                    : client.name || 'Maria Garcia'
                }
                avatar={client.avatar || '/assets/images/user-profile.jpeg'}
                role={client.type as ClientRole}
                status={client.status as ClientStatus}
                sessionsLabel={client.session_package ? `${client.session_package.sessions_left} of ${client.session_package.total_sessions} sessions left` : undefined}
                onEditRow1={() => handleOpenSessionModal(client)}
                onActionRow2={() => handleOpenSessionModal(client)}
              />
            ))}
          </div>
        ) : (
          /* ── Default / Compact view ── */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {MOCK_CLIENTS.map((client) => (
              <ClientCard key={client.id} {...client} onNudge={handleOpenNudgeModal} onClick={handleOpenNudgeModal} />
            ))}
          </div>
        )}

        {!!clientList?.data && clientList.data.totalPages > 1 && (
          <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-6">
            <div className="text-sm text-gray-500">
              Showing <span className="font-medium">{(currentPage - 1) * pageSize + 1}</span> to{' '}
              <span className="font-medium">
                {Math.min(currentPage * pageSize, clientList.data.totalItems)}
              </span>{' '}
              of <span className="font-medium">{clientList.data.totalItems}</span> clients
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="light"
                outline
                size="sm"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="h-9 px-4 cursor-pointer disabled:cursor-not-allowed"
              >
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: clientList.data.totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`min-w-[36px] h-9 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      currentPage === page ? 'bg-primary text-white' : 'text-[#111624] hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <Button
                variant="light"
                outline
                size="sm"
                disabled={currentPage === clientList.data.totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="h-9 px-4 cursor-pointer disabled:cursor-not-allowed"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
      <SearchClientsModal open={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
      {isAddClientModalOpen ? <AddClientModal onClose={() => setIsAddClientModalOpen(false)} /> : null}

      <SendNudgeModal
        open={isNudgeModalOpen}
        onClose={() => setIsNudgeModalOpen(false)}
        clientId={selectedNudgeClientId}
        clientName={selectedClientData?.name || ''}
        clientAvatar={selectedClientData?.avatar || ''}
        tags={selectedClientData?.tags.map((t) => t.label) || []}
      />

      <SessionDetailsModal
        key={`${selectedSessionClient?._id}-${isSessionModalOpen}`}
        open={isSessionModalOpen}
        onClose={() => setIsSessionModalOpen(false)}
        clientName={selectedSessionClient?.name || ''}
        initialData={sessionInitialData}
        client={selectedSessionClient || undefined}
        onUpdate={(data) => console.log('Updating session for', selectedSessionClient?._id, data)}
      />
    </ModuleContext.Provider>
  )
}

export default Index
