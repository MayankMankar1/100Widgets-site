import type { Metadata } from "next";
import { ContactEmail, Doc } from "@/components/Doc";

export const metadata: Metadata = {
  title: "Delete your data",
  description: "How to delete what 100Widgets saved on your phone, your Android backup and any email you sent us.",
};

export default function DeleteDataPage() {
  return (
    <Doc
      title="Delete your data"
      lede="100Widgets keeps its data on your phone, not on a server. You can delete all of it yourself, right away, without asking us."
      sections={[
        {
          id: "everything",
          title: "Delete everything in the app",
          body: (
            <>
              <ol>
                <li>Open your phone’s settings and tap Apps.</li>
                <li>Find 100Widgets and tap Storage.</li>
                <li>Tap Clear data (on some phones, Clear storage) and confirm.</li>
              </ol>
              <p>
                This deletes your settings, saved widgets and wallpapers, step counts and everything entered in widgets. It
                can’t be undone. Uninstalling the app deletes the same data.
              </p>
            </>
          ),
        },
        {
          id: "one-widget",
          title: "Delete one widget’s entries",
          body: (
            <p>
              Remove the widget from your home screen. Its entries, such as glasses of water or mood check-ins, are deleted
              with it. The exception is today’s step count, which is shared by all Steps widgets: clear the app’s data to
              remove it.
            </p>
          ),
        },
        {
          id: "backup",
          title: "Delete the copy in your Android backup",
          body: (
            <p>
              If backup is on, your own Google account may hold a copy of the app’s data. You can manage or turn off that
              backup in your phone’s settings, under Google, then Backup. We can’t see it or delete it for you.
            </p>
          ),
        },
        {
          id: "emails",
          title: "Delete emails you sent us",
          body: (
            <>
              <p>
                Write from the same address to <ContactEmail subject="Delete my data" /> and ask us to delete your
                messages. We’ll delete them within 30 days and confirm when it’s done.
              </p>
              <p>
                Support emails are the only personal data we could hold about you. We delete them within 12 months of the
                last reply even if you don’t ask.
              </p>
            </>
          ),
        },
        {
          id: "wallpaper",
          title: "What stays",
          body: (
            <p>
              A wallpaper you’ve set belongs to your phone and stays until you choose another one. Google Play keeps its own
              record of the apps you’ve installed, which you can manage in your Google account.
            </p>
          ),
        },
      ]}
    />
  );
}
