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
import { TransformPicker } from './TransformPicker';
import { textTransforms } from '../transformMapping';
import { mergeStyles } from '@/utilities/styleUtils';

type Props = {
  item: ToolbarGroupItem & {
    current?: () => string | null;
  };
};

/**
 * Apply text transform - preserves other inline styles
 */
function applyTextTransform(transformClass: string | null) {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) {
    return;
  }

  let transformOption = null;
  if (transformClass) {
    transformOption = textTransforms.find(t => t.class === transformClass);
    if (!transformOption) {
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
            (beforeNode as any).__textColorClass = (
              node as any
            ).__textColorClass;
            (beforeNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;
            (beforeNode as any).__textTransformClass = (
              node as any
            ).__textTransformClass;
            nodesToInsert.push(beforeNode);
          }

          if (selectedText) {
            const selectedNode = $createTextNode(selectedText);

            let newStyle: string;
            if (transformClass && transformOption) {
              // Map Tailwind class to CSS value
              const cssTransform =
                transformClass === 'normal-case' ? 'none' : transformClass;
              newStyle = mergeStyles(nodeStyle, {
                'text-transform': cssTransform,
              });
              (selectedNode as any).__textTransformClass = transformClass;
            } else {
              newStyle = mergeStyles(nodeStyle, { 'text-transform': null });
              delete (selectedNode as any).__textTransformClass;
            }

            // Preserve other properties
            (selectedNode as any).__textColorClass = (
              node as any
            ).__textColorClass;
            (selectedNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;

            selectedNode.setStyle(newStyle);
            nodesToInsert.push(selectedNode);
          }

          if (afterText) {
            const afterNode = $createTextNode(afterText);
            afterNode.setStyle(nodeStyle);
            (afterNode as any).__textColorClass = (
              node as any
            ).__textColorClass;
            (afterNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;
            (afterNode as any).__textTransformClass = (
              node as any
            ).__textTransformClass;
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
          const writableNode = node.getWritable();

          let newStyle: string;
          if (transformClass && transformOption) {
            const cssTransform =
              transformClass === 'normal-case' ? 'none' : transformClass;
            newStyle = mergeStyles(nodeStyle, {
              'text-transform': cssTransform,
            });
            (writableNode as any).__textTransformClass = transformClass;
          } else {
            newStyle = mergeStyles(nodeStyle, { 'text-transform': null });
            delete (writableNode as any).__textTransformClass;
          }

          // Preserve other properties
          if ((node as any).__textColorClass) {
            (writableNode as any).__textColorClass = (
              node as any
            ).__textColorClass;
          }
          if ((node as any).__fontWeightClass) {
            (writableNode as any).__fontWeightClass = (
              node as any
            ).__fontWeightClass;
          }

          writableNode.setStyle(newStyle);
        }
      } else {
        const writableNode = node.getWritable();

        let newStyle: string;
        if (transformClass && transformOption) {
          const cssTransform =
            transformClass === 'normal-case' ? 'none' : transformClass;
          newStyle = mergeStyles(nodeStyle, { 'text-transform': cssTransform });
          (writableNode as any).__textTransformClass = transformClass;
        } else {
          newStyle = mergeStyles(nodeStyle, { 'text-transform': null });
          delete (writableNode as any).__textTransformClass;
        }

        // Preserve other properties
        if ((node as any).__textColorClass) {
          (writableNode as any).__textColorClass = (
            node as any
          ).__textColorClass;
        }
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

export const DropdownTransformPicker: React.FC<Props> = ({ item }) => {
  const [editor] = useLexicalComposerContext();
  const [selectedTransform, setSelectedTransform] = useState<string>('');

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const currentTransform = item?.current?.() || null;
        setSelectedTransform(currentTransform || '');
      });
    });
  }, [editor, item]);

  const handleTransformSelect = (transformClass: string | null) => {
    editor.update(() => {
      applyTextTransform(transformClass);
      setSelectedTransform(transformClass || '');
    });
  };

  return (
    <TransformPicker
      onTransformSelect={handleTransformSelect}
      selectedTransform={selectedTransform}
    />
  );
};
