import { lazy, Suspense } from 'react'
const Model = lazy(() => import('./Models'))

// A small 3D object in the corner of a section.
export default function Accent({ kind, fire }) {
  return (
    <div aria-hidden className="pointer-events-none absolute -top-22 right-0 h-20 w-24 md:-top-12 md:h-36 md:w-52">
      <Suspense fallback={null}><Model kind={kind} fire={fire} /></Suspense>
    </div>
  )
}
