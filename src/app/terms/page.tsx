import type { Metadata } from "next";
import { ContactEmail, Doc } from "@/components/Doc";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using the 100Widgets app and website, in plain language.",
};

export default function TermsPage() {
  return (
    <Doc
      title="Terms of Service"
      lede={
        <>
          These terms cover the {site.name} app and this website. By using them you agree to these terms. If you don’t
          agree, please don’t use them. “We” means {site.developer || `the developer of ${site.name}`}.
        </>
      }
      updated={site.legalUpdated}
      sections={[
        {
          id: "using",
          title: "Using the app",
          body: (
            <>
              <p>
                You may install and use {site.name} on Android devices you own or control, for your own personal use. You
                don’t need an account.
              </p>
              <p>Please don’t:</p>
              <ul>
                <li>copy, resell or republish the app, its widgets or its wallpapers</li>
                <li>take the artwork out of the app to use in another app, product or wallpaper collection</li>
                <li>use the app to break the law or to harm someone else’s device</li>
              </ul>
              <p>Sharing screenshots of your home screen is welcome.</p>
            </>
          ),
        },
        {
          id: "content",
          title: "Designs and wallpapers",
          body: (
            <p>
              The app, its widget designs, its wallpapers and the {site.name} name belong to us or to the people who
              licensed them to us. We give you a personal, non-exclusive right to use them on your devices. The fonts are
              open source and remain under their own licenses.
            </p>
          ),
        },
        {
          id: "health",
          title: "Not medical advice",
          body: (
            <p>
              Widgets such as Steps, Hydration, Caffeine, Mood, Breathe and Pill reminder are simple personal trackers.{" "}
              <strong>
                {site.name} is not a medical device and does not diagnose, treat, cure or prevent any medical condition.
              </strong>{" "}
              Counts and times can be late or wrong. Don’t rely on a widget to take medicine or make a health decision,
              and ask a healthcare professional for medical advice.
            </p>
          ),
        },
        {
          id: "accuracy",
          title: "How widgets behave",
          body: (
            <p>
              Android and your phone’s launcher decide when widgets update, how big they are and whether an app can add
              them. A widget can lag behind, look different or stop updating, especially with strict battery saving. Don’t
              depend on one for anything critical, such as an important alarm.
            </p>
          ),
        },
        {
          id: "price",
          title: "Price",
          body: (
            <p>
              The app is free today and shows no ads. If we add paid features later, we’ll show the price before you buy,
              and Google Play will handle payment and refunds under its own rules.
            </p>
          ),
        },
        {
          id: "updates",
          title: "Updates and changes",
          body: (
            <p>
              We may add, change or remove features and designs, and we may stop offering the app. We may also update these
              terms. The date at the top shows the latest version, and using the app after a change means you accept it.
            </p>
          ),
        },
        {
          id: "warranty",
          title: "No warranty",
          body: (
            <p>
              We work hard to make the app good, but we provide it “as is”, without a promise that it will always work, be
              free of errors or suit a particular purpose. As far as the law allows, we aren’t responsible for indirect
              losses, lost data or costs that come from using the app or from being unable to use it.
            </p>
          ),
        },
        {
          id: "rights",
          title: "Your legal rights",
          body: (
            <p>
              Nothing here takes away rights that the consumer law of your country gives you and that can’t be waived.
              {site.governingLaw ? ` Otherwise, the law of ${site.governingLaw} applies to these terms.` : ""}
            </p>
          ),
        },
        {
          id: "ending",
          title: "Stopping",
          body: (
            <p>
              You can stop at any time by uninstalling the app. If you break these terms, your right to use the app ends.
              See <a href="/delete-data/">Delete your data</a> for what uninstalling removes.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              Questions about these terms: <ContactEmail subject="Terms question" />.
            </p>
          ),
        },
      ]}
    />
  );
}
