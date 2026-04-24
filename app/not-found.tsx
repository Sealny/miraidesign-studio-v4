import Link from 'next/link'

export default function NotFound() {
  return (
    <main className='section-spacing'>
      <div className='section-shell'>
        <div className='panel mx-auto max-w-2xl p-8 text-center sm:p-10'>
          <span className='eyebrow'>404</span>
          <h1 className='section-title mt-6'>That page is not available.</h1>
          <p className='mx-auto mt-5 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg'>
            The link may be outdated or the page may have moved. The main studio site is still available below.
          </p>
          <Link
            href='/'
            className='mt-8 inline-flex rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white'
          >
            Back to the homepage
          </Link>
        </div>
      </div>
    </main>
  )
}
