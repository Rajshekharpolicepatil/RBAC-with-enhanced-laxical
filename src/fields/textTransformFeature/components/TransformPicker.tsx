'use client';

import React from 'react';
import { textTransforms } from '../transformMapping';

type Props = {
  onTransformSelect: (transformClass: string | null) => void;
  selectedTransform?: string;
};

export const TransformPicker: React.FC<Props> = ({
  onTransformSelect,
  selectedTransform,
}) => {
  return (
    <div
      style={{
        padding: '12px',
        minWidth: '200px',
        maxWidth: '240px',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: '12px',
          fontSize: '13px',
          fontWeight: '600',
          color: '#1f2937',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        Text Transform
      </div>

      {/* Transform Options */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          marginBottom: '12px',
        }}
      >
        {textTransforms.map(transform => {
          const isSelected = selectedTransform === transform.class;

          return (
            <button
              key={transform.class}
              onClick={() => onTransformSelect(transform.class)}
              type='button'
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '14px',
                color: isSelected ? '#FF2727' : '#1f2937',
                backgroundColor: isSelected ? '#fff1f1' : 'transparent',
                border: isSelected ? '2px solid #FF2727' : '1px solid #e5e7eb',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                outline: 'none',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
              onMouseEnter={e => {
                if (!isSelected) {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                  e.currentTarget.style.borderColor = '#d1d5db';
                }
              }}
              onMouseLeave={e => {
                if (!isSelected) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                }
              }}
              onFocus={e => {
                e.currentTarget.style.outline =
                  '2px solid rgba(255, 39, 39, 0.3)';
                e.currentTarget.style.outlineOffset = '2px';
              }}
              onBlur={e => {
                e.currentTarget.style.outline = 'none';
              }}
              aria-label={`Select ${transform.label} transform`}
              aria-pressed={isSelected}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontWeight: '500' }}>{transform.label}</span>
                {isSelected && (
                  <svg
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M13.3333 4L6 11.3333L2.66667 8'
                      stroke='#FF2727'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                )}
              </div>
              <span
                style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  fontWeight: '400',
                }}
              >
                {transform.description}
              </span>
            </button>
          );
        })}
      </div>

      {/* Clear Button */}
      <div
        style={{
          paddingTop: '12px',
          borderTop: '1px solid #e5e7eb',
        }}
      >
        <button
          onClick={() => onTransformSelect(null)}
          type='button'
          style={{
            width: '100%',
            padding: '10px 14px',
            fontSize: '14px',
            fontWeight: '500',
            color: '#6b7280',
            backgroundColor: 'transparent',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
            outline: 'none',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = '#1f2937';
            e.currentTarget.style.backgroundColor = '#f3f4f6';
            e.currentTarget.style.borderColor = '#d1d5db';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = '#6b7280';
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.borderColor = '#e5e7eb';
          }}
          onFocus={e => {
            e.currentTarget.style.outline = '2px solid rgba(255, 39, 39, 0.3)';
            e.currentTarget.style.outlineOffset = '2px';
          }}
          onBlur={e => {
            e.currentTarget.style.outline = 'none';
          }}
          aria-label='Clear text transform'
        >
          Clear Transform
        </button>
      </div>
    </div>
  );
};
