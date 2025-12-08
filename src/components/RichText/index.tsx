import {
  DefaultNodeTypes,
  SerializedLinkNode,
  type DefaultTypedEditorState,
  SerializedHeadingNode,
  SerializedTextNode,
} from '@payloadcms/richtext-lexical'
import {
  JSXConvertersFunction,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'
import { cn } from '@/utilities/ui'
import { H1, H2, H3, H4, H5, Text } from '@/designSystem/typography'
import Link from 'next/link'
import { defaultColors } from '@/fields/fontColorFeature/colorMapping'
import { getWeightByValue } from '@/fields/fontWeightFeature/weightMapping'
import { getTransformByClass } from '@/fields/textTransformFeature/transformMapping'

type NodeTypes = DefaultNodeTypes

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  const slug = value.slug
  if (relationTo === 'insights') return `/insights/${slug}`
  if (relationTo === 'services' || relationTo === 'sub-services') return `/${slug}`
  return `/${slug}`
}

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const headingNode = node as SerializedHeadingNode
    const Tag = headingNode.tag
    const children = nodesToJSX({ nodes: node.children })

    // Map HTML tags to design system components
    switch (Tag) {
      case 'h1':
        return <H1>{children}</H1>
      case 'h2':
        return <H2>{children}</H2>
      case 'h3':
        return <H3>{children}</H3>
      case 'h4':
        return <H4>{children}</H4>
      case 'h5':
        return <H5>{children}</H5>
      default:
        return <H5>{children}</H5>
    }
  },
  paragraph: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children })
    // Note: All paragraphs use 'paragraph' variant
    // To support 'label' variant, we would need custom Lexical nodes
    // (See Design System Integration Phase 2 for implementation)
    return (
      <Text as="p" variant="paragraph" size="md" className="pb-token-4">
        {children}
      </Text>
    )
  },
  list: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children })
    const listType = node.listType
    switch (listType) {
      case 'bullet':
        return <ul className="list-disc pl-token-7 mt-token-1">{children}</ul>
      case 'number':
        return <ol className="list-decimal pl-token-7 mt-token-1">{children}</ol>
      default:
        return <ul className="list-disc pl-token-7 mt-token-1">{children}</ul>
    }
  },
  listitem: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children })
    return (
      <li className="pb-token-4">
        <Text as="span" variant="label" size="lg">
          {children}
        </Text>
      </li>
    )
  },
  link: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children })
    const linkNode = node as SerializedLinkNode
    const href =
      linkNode.fields.linkType === 'internal'
        ? internalDocToHref({ linkNode })
        : linkNode.fields.url || ''

    return (
      <Link
        href={href}
        className="text-primary-600 hover:text-primary-800 transition-all hover:underline"
        target={linkNode.fields.newTab ? '_blank' : undefined}
        rel={linkNode.fields.newTab ? 'noopener noreferrer' : undefined}
      >
        {children}
      </Link>
    )
  },
  text: ({ node }) => {
    const textNode = node as SerializedTextNode & {
      __textColorClass?: string
      __fontWeightClass?: string
      __textTransformClass?: string
    }

    const text = textNode.text
    const textColorClass = textNode.__textColorClass
    const fontWeightClass = textNode.__fontWeightClass
    const textTransformClass = textNode.__textTransformClass
    const inlineStyle = textNode.style

    // ---------------------------------------------
    // Priority 1: Stored Tailwind classes from Lexical
    // ---------------------------------------------
    if (fontWeightClass || textColorClass || textTransformClass) {
      return <span className={cn(fontWeightClass, textColorClass, textTransformClass)}>{text}</span>
    }

    // ---------------------------------------------
    // Priority 2: Parse inline styles if they exist
    // ---------------------------------------------
    if (inlineStyle) {
      let detectedColorClass: string | null = null
      let detectedWeightClass: string | null = null
      let detectedTransformClass: string | null = null

      // Parse all styles at once
      const styleMap: Record<string, string> = {}
      inlineStyle.split(';').forEach((decl) => {
        const [prop, val] = decl.split(':').map((s) => s.trim())
        if (prop && val) {
          styleMap[prop] = val
        }
      })

      // 1. Extract COLOR
      if (styleMap.color) {
        const hexColor = styleMap.color
        const colorOption = defaultColors.find(
          (c) => c.hexValue.toLowerCase() === hexColor.toLowerCase(),
        )
        if (colorOption) {
          detectedColorClass = colorOption.textClass
        }
      }

      // 2. Extract FONT-WEIGHT
      if (styleMap['font-weight']) {
        const cssWeight = styleMap['font-weight']
        const weightOption = getWeightByValue(cssWeight)
        if (weightOption) {
          detectedWeightClass = weightOption.class
        }
      }

      // 3. Extract TEXT-TRANSFORM
      if (styleMap['text-transform']) {
        const cssTransform = styleMap['text-transform']
        // Map CSS values back to Tailwind classes
        let tailwindTransform: string | null = null

        if (cssTransform === 'uppercase') tailwindTransform = 'uppercase'
        else if (cssTransform === 'lowercase') tailwindTransform = 'lowercase'
        else if (cssTransform === 'capitalize') tailwindTransform = 'capitalize'
        else if (cssTransform === 'none') tailwindTransform = 'normal-case'

        if (tailwindTransform) {
          const transformOption = getTransformByClass(tailwindTransform)
          if (transformOption) {
            detectedTransformClass = transformOption.class
          }
        }
      }

      // 4. If Tailwind class matches found → use them
      if (detectedColorClass || detectedWeightClass || detectedTransformClass) {
        return (
          <span className={cn(detectedWeightClass, detectedColorClass, detectedTransformClass)}>
            {text}
          </span>
        )
      }

      // 5. Fallback → Inline styles (for any unmatched styles)
      const inlineStyleObj: React.CSSProperties = {}
      if (styleMap.color) inlineStyleObj.color = styleMap.color
      if (styleMap['font-weight']) inlineStyleObj.fontWeight = styleMap['font-weight']
      if (styleMap['text-transform'])
        inlineStyleObj.textTransform = styleMap['text-transform'] as any

      if (Object.keys(inlineStyleObj).length > 0) {
        return <span style={inlineStyleObj}>{text}</span>
      }
    }

    // Default - no styles
    return <>{text}</>
  },
})

type Props = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        'payload-richtext',
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert': enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
