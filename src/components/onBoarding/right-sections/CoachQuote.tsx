import { ReactNode } from 'react'

export interface CoachQuoteProps {
  quote: string
  author: string
  title: string
  topChildren?: ReactNode
}

const CoachQuote = ({ quote, author, title, topChildren }: CoachQuoteProps) => {
  return (
    <div className="text-white w-full">
      {topChildren ? <div className="mb-8">{topChildren}</div> : null}

      <blockquote className="fs-18 md:fs-28 font-medium leading-relaxed mb-6">{`"${quote}"`}</blockquote>

      <div className="text-white/70 fs-14 md:fs-16 font-normal">
        {author}, {title}
      </div>
    </div>
  )
}

export default CoachQuote
