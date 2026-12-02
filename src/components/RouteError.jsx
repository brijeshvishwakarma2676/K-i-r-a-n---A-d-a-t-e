import { useEffect } from 'react'
import { Link, useRouteError } from 'react-router'
import Seo from './Seo'
import { T } from '../i18n'

/*
  Shown inside the site's header and footer when a page fails while drawing (routes.jsx), in place
  of React Router's developer screen. The error still goes to the console, so it can be found.
*/
export default function RouteError() {
  const error = useRouteError()
  useEffect(() => {
    console.error(error)
  }, [error])
  return (
    <>
      <Seo title="Something went wrong" description="This page could not be shown." noindex />
      <section className="wrap flex min-h-[70svh] flex-col justify-end pb-24 pt-[calc(var(--header-h)+3rem)]">
        <h1 className="display max-w-[16ch] text-[clamp(2.6rem,1.8rem+4vw,6rem)] font-light leading-[0.95]">
          <T>Something went wrong on this page.</T>
        </h1>
        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          <button type="button" onClick={() => window.location.reload()} className="arrow-link">
            <T>Reload the page</T>
          </button>
          <Link to="/" className="arrow-link"><T>Home</T></Link>
        </div>
      </section>
    </>
  )
}
