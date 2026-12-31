import { Cta } from "@/components/ui/cta";

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[70svh] items-center pt-32 pb-16 text-fg">
      <div className="container-x">
        <p className="eyebrow text-sky">404</p>
        <h1 className="display-2 mt-4 max-w-3xl">This page is not part of the site.</h1>
        <p className="lede mt-4 max-w-xl text-fg-secondary">The address may have changed, or the page may never have existed.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Cta href="/">Back to home</Cta>
          <Cta href="/contact" variant="ghost-dark">
            Contact us
          </Cta>
        </div>
      </div>
    </section>
  );
}
