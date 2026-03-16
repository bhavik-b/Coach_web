import growthArrow from '@/assets/svg/growth-arrow.svg'
import { translation } from '@/lib/utils/translations'

const OneStepCloser = () => {
  return (
    <div className="text-white">
      <h2 className="text-white fs-20 md:fs-24 font-bold mb-3">{translation.ONE_STEP_CLOSER}</h2>
      <p className="text-gray-300 fs-14 md:fs-16 mb-4 md:mb-8 leading-relaxed max-w-[90%] md:max-w-[60%]">{translation.VERIFY_DESCRIPTION}</p>

      <div className="flex flex-col md:flex-row md:items-center gap-1.5 md:gap-4 w-fit">
        <div className="md:bg-white/10 md:backdrop-blur-md w-fit h-fit md:w-14 md:h-14 md:rounded-2xl flex items-center justify-center">
          <img src={growthArrow} alt="Growth" className="w-5 h-5 md:w-6 md:h-6" />
        </div>
        <div>
          <h3 className="fs-14 md:fs-18 font-bold text-white leading-none mb-1">3,500+</h3>
          <p className="text-white/80 fs-11 md:fs-13 font-normal">{translation.COACHES_VERIFIED}</p>
        </div>
      </div>
    </div>
  )
}

export default OneStepCloser
