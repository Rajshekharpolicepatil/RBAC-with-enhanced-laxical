import {
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  $isElementNode,
} from '@payloadcms/richtext-lexical/lexical';
import { textTransforms } from '../transformMapping';

export function getCurrentTransformClass(): string | null {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) {
    return null;
  }

  const nodes = selection.getNodes();
  let foundTransformClass: string | null = null;

  for (const node of nodes) {
    if ($isTextNode(node)) {
      // Check detail property (serialized)
      const detail = node.getDetail();
      let textTransformClass: string | null = null;

      if (typeof detail === 'object' && detail !== null) {
        textTransformClass =
          (detail as Record<string, any>).__textTransformClass || null;
      }

      // Fallback to direct property
      if (!textTransformClass) {
        textTransformClass = (node as any).__textTransformClass || null;
      }

      if (textTransformClass) {
        const transformOption = textTransforms.find(
          t => t.class === textTransformClass
        );
        if (transformOption) {
          foundTransformClass = textTransformClass;
          break;
        }
      }

      // Check parent span for transform class
      const parent = node.getParent();
      if ($isElementNode(parent) && parent.getType() === 'span') {
        const className = (parent as any).getClassName?.() || '';
        if (className) {
          const transformOption = textTransforms.find(
            t => className === t.class || className.includes(t.class)
          );
          if (transformOption) {
            foundTransformClass = transformOption.class;
            break;
          }
        }
      }
    }
  }

  return foundTransformClass;
}
