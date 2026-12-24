import type { Metadata } from "next";
import { ContactEmail, Doc } from "@/components/Doc";

export const metadata: Metadata = {
  title: "Contact and support",
  description: "Get help with 100Widgets: adding widgets, late updates, steps, wallpapers, and how to reach us.",
};

export default function SupportPage() {
  return (
    <Doc
      title="Contact and support"
      lede="Most questions are answered below. If yours isn’t, write to us."
      sections={[
        {
          id: "contact",
          title: "Write to us",
          body: (
            <>
              <p>
                Email <ContactEmail subject="100Widgets support" />.
              </p>
              <p>For a problem with a widget, these details help us find it faster:</p>
              <ul>
                <li>your phone model and Android version</li>
                <li>your home screen app, if it isn’t the one your phone came with</li>
                <li>the widget’s name, and a screenshot if you can</li>
              </ul>
            </>
          ),
        },
        {
          id: "adding",
          title: "Adding widgets",
          body: (
            <>
              <h3>How do I add a widget?</h3>
              <p>
                Open a widget in the app, choose its size and tap Add to home screen. You can also long-press an empty spot
                on your home screen, tap Widgets, find 100Widgets and pick a design.
              </p>
              <h3>Nothing happens when I tap Add to home screen</h3>
              <p>
                Some home screen apps don’t let other apps add widgets. Use the long-press way above instead.
              </p>
              <h3>How do I remove one?</h3>
              <p>Long-press it on your home screen and drag it to Remove. This also deletes the entries saved in it.</p>
            </>
          ),
        },
        {
          id: "updating",
          title: "Widgets that lag or stop",
          body: (
            <>
              <h3>The battery widget shows an old number</h3>
              <p>
                Android limits how often widgets refresh to save power. Opening the app refreshes it at once. You can also
                choose a shorter interval in Settings, under Update frequency.
              </p>
              <h3>My widgets stopped updating</h3>
              <p>
                Your phone may be putting the app to sleep. In your phone’s settings, open Apps, then 100Widgets, then
                Battery, and choose Unrestricted. The names differ a little between brands.
              </p>
            </>
          ),
        },
        {
          id: "steps",
          title: "Steps, music and habits",
          body: (
            <>
              <h3>The Steps widget doesn’t count</h3>
              <p>
                It needs a phone with a step counter and the Physical activity permission. Tap the widget to allow it. It
                counts from the moment you allow it, so the first day starts at zero.
              </p>
              <h3>Why don’t the music widgets show the song?</h3>
              <p>
                Reading the song title needs access to all your notifications, and we don’t want to ask for that. The
                widgets play and pause whatever is already playing.
              </p>
              <h3>Can I rely on the pill reminder?</h3>
              <p>
                No. It’s a simple daily check mark and doesn’t send alerts. 100Widgets is not a medical device and does not
                diagnose, treat, cure or prevent any medical condition. Ask a healthcare professional about your medicine.
              </p>
            </>
          ),
        },
        {
          id: "app",
          title: "Wallpapers and the app",
          body: (
            <>
              <h3>How do I set a wallpaper?</h3>
              <p>Open one in the app, choose Home, Lock or Both, and tap Apply wallpaper.</p>
              <h3>Which phones does it run on?</h3>
              <p>Phones with Android 8.0 or newer. It works offline.</p>
              <h3>Do I need an account?</h3>
              <p>
                No. There’s nothing to sign up for. See also <a href="/privacy/">Privacy Policy</a> and{" "}
                <a href="/delete-data/">Delete your data</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
