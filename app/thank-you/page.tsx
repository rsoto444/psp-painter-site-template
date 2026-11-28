import Link from "next/link";
import { nameAtEnd, config } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `Thank you | ${config.businessName}`,
  description: `Your quote request was sent to ${nameAtEnd}.`,
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="section">
      <div className="container narrow center">
        <h1>Thanks, we got your request</h1>
        <p className="lead-dark">{config.copy.thankYouNext}</p>
        <p className="big-phone">
          <a href={`tel:${config.phoneTel}`}>{config.phoneDisplay}</a>
        </p>
        <p>
          <Link href="/">Back to the home page</Link>
        </p>
      </div>
    </section>
  );
}
