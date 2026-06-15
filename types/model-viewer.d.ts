// Type declarations for @google/model-viewer custom element
// This allows TypeScript / JSX to accept <model-viewer> without errors.

import type { ModelViewerElement } from '@google/model-viewer'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<ModelViewerElement> & {
          src?: string
          alt?: string
          poster?: string
          'camera-controls'?: boolean | string
          'auto-rotate'?: boolean | string
          'auto-rotate-delay'?: number | string
          'rotation-per-second'?: string
          'shadow-intensity'?: number | string
          'shadow-softness'?: number | string
          'environment-image'?: string
          exposure?: number | string
          'field-of-view'?: string
          'min-field-of-view'?: string
          'max-field-of-view'?: string
          'interaction-prompt'?: string
          loading?: 'auto' | 'lazy' | 'eager'
          reveal?: string
          style?: React.CSSProperties
          className?: string
          id?: string
          ar?: boolean | string
          'ar-modes'?: string
        },
        ModelViewerElement
      >
    }
  }
}
