import Account from '@/component/Account'
import { Suspense } from 'react'

const page = () => {
  return (
    <Suspense fallback={<div className="mx-auto w-full max-w-[1170px] px-4 py-16">Loading account…</div>}>
      <Account />
    </Suspense>
  )
}

export default page