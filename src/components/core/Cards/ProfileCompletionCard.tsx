import { Button } from '@/components/core/Button/Button'

const ProfileCompletionCard = () => {
  return (
    <div className="w-full h-[240px] bg-white rounded-2xl p-8 border border-border-gray-00000014 shadow-sm flex flex-col justify-between opacity-50 pointer-events-none">
      <div>
        <h3 className="fs-18 font-bold text-gray-900 mb-2">Complete your coach profile</h3>
        <p className="fs-14 font-normal text-icon-secondary-disabled leading-6">Finish setting up your profile to unlock your first 100 Molt credits.</p>
      </div>

      <div className="mt-4">
        <div className="flex justify-between items-end mb-2">
          <div className="fs-14 font-bold text-gray-900">3 steps left</div>
          <div className="fs-14 font-normal text-icon-secondary-disabled">Earn 100 Molt credits</div>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="bg-gray-900 h-full w-1/3 rounded-full" />
        </div>
      </div>

      <Button variant="dark" className="w-full bg-[#0F172A] hover:bg-gray-800 text-white font-bold fs-15 py-3 rounded-xl mt-6 disabled:opacity-100" title="Complete profile" disabled />
    </div>
  )
}

export default ProfileCompletionCard
