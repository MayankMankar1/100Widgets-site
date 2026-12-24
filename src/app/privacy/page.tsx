import type { Metadata } from "next";
import { ContactEmail, Doc, Terms } from "@/components/Doc";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "100Widgets doesn't collect your data. What the app reads, what stays on your phone and how to delete it.",
};

/*
 * Written from what the V2 app does (its manifest, widget/WidgetData.kt, widget/MotionWidget.kt).
 * Anything that changes there (a new permission, INTERNET, crash reports, analytics, ads) must
 * change here first, along with Play's Data safety form (play-store/listing.md in the app repo).
 */
export default function PrivacyPage() {
  return (
    <Doc
      title="Privacy Policy"
      lede={
        <>
          This policy covers the {site.name} app for Android and this website
          {site.developer ? <>, both made by {site.developer}</> : null}. In it, “we” means the developer of {site.name}.
        </>
      }
      updated={site.legalUpdated}
      summary={[
        <>We don’t collect, sell or share your personal data.</>,
        <>The app has no internet permission, so it can’t send your data anywhere itself.</>,
        <>There are no accounts, no ads and no tracking.</>,
        <>What you enter in a widget stays on your phone, and you can delete it at any time.</>,
      ]}
      sections={[
        {
          id: "on-your-phone",
          title: "What the app keeps on your phone",
          body: (
            <>
              <p>The app saves only what it needs to work, in its own private storage on your phone:</p>
              <Terms
                items={[
                  { name: "Settings", text: "Accent color, clock format, update frequency, haptics and reduced motion." },
                  { name: "Saved items", text: "The widgets and wallpapers you save to your collection." },
                  {
                    name: "Widget entries",
                    text: "What you tap into a widget: glasses of water, cups of coffee, a mood check-in, a daily pill marked as taken, streaks, plant watering, focus rounds and similar.",
                  },
                  { name: "Steps", text: "Today’s step count, only if you add the Steps widget and allow it." },
                ]}
              />
              <p>We never receive any of this. We can’t see it, and we have no copy of it.</p>
            </>
          ),
        },
        {
          id: "reads",
          title: "What the app reads from your phone",
          body: (
            <>
              <p>Some widgets show live information. They read it on your phone, at the moment they need it:</p>
              <ul>
                <li>battery level and charging state (Battery)</li>
                <li>your next alarm time (Sunrise alarm)</li>
                <li>whether something is playing, but not what it is (music widgets)</li>
                <li>the direction your phone is facing, when you tap the widget (Compass)</li>
                <li>the step counter, with your permission (Steps)</li>
                <li>the flashlight’s on or off state (Torch)</li>
                <li>the date, time, time zone and language</li>
              </ul>
              <p>
                The app doesn’t read your location, contacts, photos, messages, calendar, notifications or the list of
                apps you have installed.
              </p>
            </>
          ),
        },
        {
          id: "permissions",
          title: "Permissions",
          body: (
            <>
              <p>
                Only one permission needs your answer, and only if you use the Steps widget. Android grants the others
                when the app is installed.
              </p>
              <Terms
                items={[
                  {
                    name: "Physical activity",
                    text: "Optional. Reads your phone’s step counter for the Steps widget. The app explains this before Android asks. You can turn it off at any time in your phone’s settings.",
                  },
                  { name: "Set wallpaper", text: "Applies a wallpaper when you tap Apply." },
                  {
                    name: "Run at startup, keep awake, foreground service",
                    text: "Used by Android’s own scheduling component to refresh widgets, including after a restart.",
                  },
                  {
                    name: "View network connections",
                    text: "Added by the same component. It can only tell whether a connection exists. It doesn’t give the app internet access.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "backup",
          title: "Android backup",
          body: (
            <p>
              If backup is turned on in your phone’s settings, Android may include this app’s saved settings and widget
              entries in the backup it keeps in your own Google account, so they return when you change phones. Google
              handles that backup under its own privacy policy. We have no access to it. You can usually turn it off in your
              phone’s settings under Google, then Backup.
            </p>
          ),
        },
        {
          id: "google-play",
          title: "Google Play",
          body: (
            <p>
              You download the app from Google Play, which has its own privacy policy. Google gives developers totals such
              as the number of installs. If you share usage and diagnostics with Google, it may also show us crash and
              performance reports. These don’t tell us who you are. If you write a public review, we can see it and your
              public profile name.
            </p>
          ),
        },
        {
          id: "website",
          title: "This website",
          body: (
            <p>
              This site sets no cookies and has no analytics, ads or forms. Its fonts and images come from the site itself.
              Like any web host, the company that hosts it receives your IP address and basic browser details when a page
              loads, which it uses to deliver the page and prevent abuse.
            </p>
          ),
        },
        {
          id: "email",
          title: "When you email us",
          body: (
            <p>
              If you write to us, we receive your email address and whatever you include. We use it only to answer you and
              fix the problem. We delete support emails within 12 months of the last reply, or sooner if you ask.
            </p>
          ),
        },
        {
          id: "sharing",
          title: "Sharing and selling",
          body: (
            <p>
              We don’t sell personal data, and we don’t share it with advertisers, data brokers or anyone else. The app
              contains no advertising or analytics code. We would hand over a support email only if the law required it.
            </p>
          ),
        },
        {
          id: "security",
          title: "How your data is protected",
          body: (
            <p>
              The app’s data sits in private storage that Android keeps other apps out of, and your phone’s own lock and
              encryption protect it. This website is served over an encrypted connection.
            </p>
          ),
        },
        {
          id: "keeping",
          title: "Keeping and deleting data",
          body: (
            <p>
              App data stays on your phone until you clear it or uninstall the app. Removing a widget from your home screen
              deletes the entries saved in that widget. See <a href="/delete-data/">Delete your data</a> for the steps.
            </p>
          ),
        },
        {
          id: "children",
          title: "Children",
          body: (
            <p>
              The app isn’t aimed at children under 13, and we don’t knowingly collect data from anyone, including
              children. If you think a child has emailed us personal details, write to us and we’ll delete them.
            </p>
          ),
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <p>
              Depending on where you live, you may have the right to see, correct, export or delete personal data a company
              holds about you, and to complain to your local data protection authority. We hold no app data, so the only
              thing we could have is an email you sent. Write to us and we’ll send it to you, correct it or delete it.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <p>
              If the app starts handling data differently, for example by adding crash reports or online wallpapers, we’ll
              update this page before that version is released and change the date at the top.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              Questions about privacy: <ContactEmail subject="Privacy question" />.
            </p>
          ),
        },
      ]}
    />
  );
}
