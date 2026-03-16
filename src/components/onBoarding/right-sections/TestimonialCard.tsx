import { ReactNode } from 'react'

export interface TestimonialCardProps {
  description: string
  userName: string
  userTitle: string
  userImage: string
  topChildren?: ReactNode
  userImageAlt?: string
}

const TestimonialCard = ({ description, userName, userTitle, userImage, topChildren, userImageAlt }: TestimonialCardProps) => {
  return (
    <div className="text-white w-full">
      {topChildren ? <div className="mb-4">{topChildren}</div> : null}

      <blockquote className="fs-16 md:fs-24 font-medium leading-5 md:leading-8 mb-6">{`"${description}"`}</blockquote>

      <div className="flex items-center gap-3">
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-white/30">
          <img src={userImage} alt={userImageAlt || userName} className="w-full h-full object-cover" />
        </div>
        <div>
          <div className="fs-14 md:fs-16">
            <span className="font-semibold">{userName}</span>
            {!!userTitle && <span className="text-white/80 font-normal">, {userTitle}</span>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
