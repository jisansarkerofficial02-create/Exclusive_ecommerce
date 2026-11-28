import ProductsPage from '@/component/ProductsPage'
import { Suspense } from 'react'

const page = () => {
  return (
    <Suspense fallback={<div className="mx-auto w-full max-w-[1170px] px-4 py-16">Loading products…</div>}>
      <ProductsPage />
    </Suspense>
  )
}

export default page