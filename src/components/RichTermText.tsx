import { Fragment, useMemo } from 'react'
import { tokenizeGlossaryText, type GlossaryTerm } from '../data/glossary'

interface RichTermTextProps {
  text: string
  onSelectTerm: (term: GlossaryTerm) => void
  className?: string
}

/**
 * Renders prose normally without permanent underlines or visual clutter.
 * Recognizable naval/submarine keywords subtly reveal interactivity on hover
 * and open the Term Dossier when clicked.
 */
export function RichTermText({ text, onSelectTerm, className }: RichTermTextProps) {
  const segments = useMemo(() => tokenizeGlossaryText(text), [text])

  return (
    <span className={className}>
      {segments.map((segment, idx) => {
        if (!segment.term) {
          return <Fragment key={idx}>{segment.text}</Fragment>
        }

        const term = segment.term
        return (
          <button
            key={`${term.id}-${idx}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelectTerm(term)
            }}
            title={`${term.term} 설명 보기`}
            className="inline p-0 m-0 border-0 bg-transparent font-inherit text-inherit align-baseline cursor-pointer rounded-[2px] transition-colors duration-150 hover:text-cyan-200 hover:underline hover:decoration-cyan-400/70 hover:underline-offset-[3px] focus:outline-none focus-visible:text-cyan-200 focus-visible:underline"
          >
            {segment.text}
          </button>
        )
      })}
    </span>
  )
}
