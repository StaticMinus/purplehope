import { notFound } from "../content/site";
import { Button } from "../components/Button";
import { usePageTitle } from "../usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="not-found on-cover">
      <div className="not-found__ruled ruled" aria-hidden="true" />
      <div className="wrap not-found__inner">
        <img src="/brand/logo-white.webp" alt="" width={120} height={144} className="not-found__dove" data-reveal="mount" data-tilt="-6" />
        <p className="not-found__code hand" data-reveal="fade">
          404
        </p>
        <h1 className="h1" data-reveal="lines">
          {notFound.title}
        </h1>
        <p className="lede" data-reveal="fade">
          {notFound.body}
        </p>
        <div className="not-found__actions" data-reveal="fade">
          <Button to="/">Back to homepage</Button>
          <Button to="/search" variant="ghost" icon="search">
            Search the site
          </Button>
        </div>
      </div>
    </section>
  );
}
