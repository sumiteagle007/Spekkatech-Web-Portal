import { Cta } from "@/components/ui/cta";

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[70svh] items-center bg-ink pt-32 pb-20 text-white">
      <div className="container-x">
        <p className="eyebrow text-aqua">404</p>
        <h1 className="display-2 mt-5 max-w-3xl">This page is not part of the site.</h1>
        <p className="lede mt-5 max-w-xl text-fog">The address may have changed, or the page may never have existed.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Cta href="/" variant="light">
            Back to home
          </Cta>
          <Cta href="/contact" variant="ghost-dark">
            Contact us
          </Cta>
        </div>
      </div>
    </section>
  );
}
