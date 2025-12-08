import {
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  $isElementNode,
} from '@payloadcms/richtext-lexical/lexical';
import { defaultColors } from '../colorMapping';

/**
 * Gets the current text color class from the selection
 * Checks for:
 * 1. __textColorClass property on text nodes (for serialization compatibility)
 * 2. Parent span elements with className containing color classes
 */
export function getCurrentColorClass(): string | null {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) {
    return null;
  }

  const nodes = selection.getNodes();
  let foundColorClass: string | null = null;

  for (const node of nodes) {
    if ($isTextNode(node)) {
      // Check detail property first (this is what serializes)
      const detail = node.getDetail();
      let textColorClass: string | null = null;

      if (typeof detail === 'object' && detail !== null) {
        textColorClass =
          (detail as Record<string, any>).__textColorClass || null;
      }

      // Fallback to direct property (for immediate access)
      if (!textColorClass) {
        textColorClass = (node as any).__textColorClass || null;
      }

      if (textColorClass) {
        const colorOption = defaultColors.find(
          color => color.textClass === textColorClass
        );
        if (colorOption) {
          foundColorClass = textColorClass;
          break;
        }
      }

      // Also check parent span elements
      const parent = node.getParent();
      if ($isElementNode(parent) && parent.getType() === 'span') {
        const className = (parent as any).getClassName?.() || '';
        if (className) {
          // Check if it contains one of our color classes
          const colorOption = defaultColors.find(
            color =>
              className === color.textClass ||
              className.includes(color.textClass)
          );
          if (colorOption) {
            foundColorClass = colorOption.textClass;
            break;
          }
        }
      }
    }
  }

  return foundColorClass;
}
