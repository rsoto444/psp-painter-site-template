import { config, has } from "@/lib/site";

// PSP does not filter or curate reviews, so this block only links out to Google.
// No testimonials, no star ratings, no review counts.
export default function ReviewsBlock() {
  const read = has(config.googleReviewsUrl) ? config.googleReviewsUrl : "";
  const leave = has(config.googleReviewLink) ? config.googleReviewLink : "";
  const demo = config.flags.demoMode;
  if (!read && !leave && !demo) return null;

  const button = (href: string, label: string, primary: boolean) =>
    href ? (
      <a className={`btn ${primary ? "btn-primary" : "btn-outline"}`} href={href} target="_blank" rel="noopener noreferrer">
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : demo ? (
      <span className={`btn ${primary ? "btn-primary" : "btn-outline"} btn-inert`} aria-disabled="true">
        {label}
      </span>
    ) : null;

  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="container reviews-inner">
        <h2 id="reviews-title">Reviews</h2>
        {demo && <p className="sample-label">Sample: links to the business&apos;s Google reviews.</p>}
        <p>See what customers say about {config.businessName} on Google, in their own words.</p>
        <div className="btn-row">
          {button(read, "Read our reviews on Google", true)}
          {button(leave, "Leave a review", false)}
        </div>
      </div>
    </section>
  );
}
