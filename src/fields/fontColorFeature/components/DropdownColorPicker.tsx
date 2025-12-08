'use client';

import React, { useState, useEffect } from 'react';
import { useLexicalComposerContext } from '@payloadcms/richtext-lexical/lexical/react/LexicalComposerContext';
import type { ToolbarGroupItem } from '@payloadcms/richtext-lexical';
import {
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  $createTextNode,
} from '@payloadcms/richtext-lexical/lexical';
import { ColorPicker } from './ColorPicker';
import { defaultColors } from '../colorMapping';
import { mergeStyles } from '@/utilities/styleUtils';

type Props = {
  item: ToolbarGroupItem & {
    current?: () => string | null;
  };
};

/**
 * Apply text color class - now preserves other inline styles
 */
function applyTextColor(textClass: string | null) {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) {
    return;
  }

  // Verify the color class exists and get hex value (if applying color)
  let colorOption = null;
  if (textClass) {
    colorOption = defaultColors.find(color => color.textClass === textClass);
    if (!colorOption) {
      return;
    }
  }

  const anchor = selection.anchor;
  const focus = selection.focus;
  const nodes = selection.getNodes();

  nodes.forEach(node => {
    if ($isTextNode(node)) {
      const nodeKey = node.getKey();
      const nodeText = node.getTextContent();
      const nodeStyle = node.getStyle();

      const isAnchorInNode = anchor.key === nodeKey;
      const isFocusInNode = focus.key === nodeKey;

      if (isAnchorInNode || isFocusInNode) {
        const anchorOffset = isAnchorInNode ? anchor.offset : 0;
        const focusOffset = isFocusInNode ? focus.offset : nodeText.length;
        const startOffset = Math.min(anchorOffset, focusOffset);
        const endOffset = Math.max(anchorOffset, focusOffset);

        if (startOffset > 0 || endOffset < nodeText.length) {
          const beforeText = nodeText.substring(0, startOffset);
          const selectedText = nodeText.substring(startOffset, endOffset);
          const afterText = nodeText.substring(endOffset);

          const nodesToInsert: ReturnType<typeof $createTextNode>[] = [];

          if (beforeText) {
            const beforeNode = $createTextNode(beforeText);
            beforeNode.setStyle(nodeStyle);
            // Preserve custom properties
            (beforeNode as any).__textColorClass = (
              node as any
            ).__textColorClass;
            (beforeNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;
            nodesToInsert.push(beforeNode);
          }

          if (selectedText) {
            const selectedNode = $createTextNode(selectedText);

            // **KEY FIX**: Merge styles instead of replacing
            let newStyle: string;
            if (textClass && colorOption) {
              newStyle = mergeStyles(nodeStyle, {
                color: colorOption.hexValue,
              });
              (selectedNode as any).__textColorClass = textClass;
            } else {
              // Clear only color, keep other styles
              newStyle = mergeStyles(nodeStyle, { color: null });
              delete (selectedNode as any).__textColorClass;
            }

            // Preserve font weight
            (selectedNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;

            selectedNode.setStyle(newStyle);
            nodesToInsert.push(selectedNode);
          }

          if (afterText) {
            const afterNode = $createTextNode(afterText);
            afterNode.setStyle(nodeStyle);
            // Preserve custom properties
            (afterNode as any).__textColorClass = (
              node as any
            ).__textColorClass;
            (afterNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;
            nodesToInsert.push(afterNode);
          }

          if (nodesToInsert.length > 0) {
            const firstNode = nodesToInsert[0];
            node.replace(firstNode);
            let previousNode = firstNode;
            for (let i = 1; i < nodesToInsert.length; i++) {
              previousNode.insertAfter(nodesToInsert[i]);
              previousNode = nodesToInsert[i];
            }
          }
        } else {
          // Entire node is selected
          const writableNode = node.getWritable();

          let newStyle: string;
          if (textClass && colorOption) {
            newStyle = mergeStyles(nodeStyle, { color: colorOption.hexValue });
            (writableNode as any).__textColorClass = textClass;
          } else {
            newStyle = mergeStyles(nodeStyle, { color: null });
            delete (writableNode as any).__textColorClass;
          }

          // Preserve font weight property
          if ((node as any).__fontWeightClass) {
            (writableNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;
          }

          writableNode.setStyle(newStyle);
        }
      } else {
        // Entire node is within selection
        const writableNode = node.getWritable();

        let newStyle: string;
        if (textClass && colorOption) {
          newStyle = mergeStyles(nodeStyle, { color: colorOption.hexValue });
          (writableNode as any).__textColorClass = textClass;
        } else {
          newStyle = mergeStyles(nodeStyle, { color: null });
          delete (writableNode as any).__textColorClass;
        }

        // Preserve font weight property
        if ((node as any).__fontWeightClass) {
          (writableNode as any).__fontWeightClass = (
            node as any
          ).__fontWeightClass;
        }

        writableNode.setStyle(newStyle);
      }
    }
  });
}

export const DropdownColorPicker: React.FC<Props> = ({ item }) => {
  const [editor] = useLexicalComposerContext();
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const currentColor = item?.current?.() || null;
        setSelectedColor(currentColor || '');
      });
    });
  }, [editor, item]);

  const handleColorSelect = (textClass: string | null) => {
    editor.update(() => {
      applyTextColor(textClass);
      setSelectedColor(textClass || '');
    });
  };

  return (
    <ColorPicker
      onColorSelect={handleColorSelect}
      selectedColor={selectedColor}
    />
  );
};
