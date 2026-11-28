import Script from "next/script";
import { config, has } from "@/lib/site";

// Optional third-party scripts. Nothing loads unless its ID is set in site.config.ts.
export default function Integrations() {
  const { chatWidgetId, analyticsId } = config.integrations;
  return (
    <>
      {has(analyticsId) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsId)}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(analyticsId)});`}
          </Script>
        </>
      )}
      {has(chatWidgetId) && (
        // GoHighLevel (LeadConnector) chat widget. Loads during browser idle time so it never slows first paint.
        // Check this against the embed snippet in the GoHighLevel sub-account (Sites > Chat Widget) when setting up.
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id={chatWidgetId}
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
