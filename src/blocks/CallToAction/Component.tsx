import React from 'react'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'

import RichText from '@/components/RichText'

export const CallToActionBlock: React.FC<CTABlockProps> = ({ content }) => {
  return (
    <div className="container">
      <div className="bg-card rounded border-border border p-4 flex flex-col gap-8 md:flex-row md:justify-between md:items-center">
        <div className="max-w-[48rem] flex items-center">
          {content && <RichText className="mb-0" data={content} enableGutter={false} />}
        </div>
      </div>
    </div>
  )
}
