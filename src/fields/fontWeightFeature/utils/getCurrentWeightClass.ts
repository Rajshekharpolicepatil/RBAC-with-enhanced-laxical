import {
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  $isElementNode,
} from '@payloadcms/richtext-lexical/lexical';
import { fontWeights } from '../weightMapping';

/**
 * Gets the current font weight class from the selection.
 * Checks for:
 * 1. __textFontWeightClass from node.getDetail() (serialized)
 * 2. Direct property on text node
 * 3. Parent <span> className containing weight class
 */
export function getCurrentWeightClass(): string | null {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) {
    return null;
  }

  const nodes = selection.getNodes();
  let foundWeightClass: string | null = null;

  for (const node of nodes) {
    if ($isTextNode(node)) {
      // -----------------------------
      // 1. Check detail() (serialized)
      // -----------------------------
      const detail = node.getDetail();
      let textWeightClass: string | null = null;

      if (typeof detail === 'object' && detail !== null) {
        textWeightClass =
          (detail as Record<string, any>).__textFontWeightClass || null;
      }

      // -----------------------------
      // 2. Direct property on the node
      // -----------------------------
      if (!textWeightClass) {
        textWeightClass = (node as any).__textFontWeightClass || null;
      }

      // If we found a weight class, validate it
      if (textWeightClass) {
        const weightOption = fontWeights.find(
          weight => weight.class === textWeightClass
        );
        if (weightOption) {
          foundWeightClass = textWeightClass;
          break;
        }
      }

      // -----------------------------
      // 3. Check parent <span> for weight styles
      // -----------------------------
      const parent = node.getParent();
      if ($isElementNode(parent) && parent.getType() === 'span') {
        const className = (parent as any).getClassName?.() || '';

        if (className) {
          const weightOption = fontWeights.find(
            weight =>
              className === weight.class || className.includes(weight.class)
          );
          if (weightOption) {
            foundWeightClass = weightOption.class;
            break;
          }
        }
      }
    }
  }

  return foundWeightClass;
}
