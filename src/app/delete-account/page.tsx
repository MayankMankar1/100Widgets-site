import type { Metadata } from "next";
import { ContactEmail, Doc } from "@/components/Doc";

export const metadata: Metadata = {
  title: "Account deletion",
  description: "100Widgets has no accounts, so there is no account to delete. Here is how to delete your data instead.",
};

/*
 * Google Play asks for this page only from apps that let people create an account. V2 doesn't. If
 * accounts are ever added, this must become a real request form or address before that release.
 */
export default function DeleteAccountPage() {
  return (
    <Doc
      title="Account deletion"
      lede="100Widgets has no accounts. You never sign up or sign in, so there’s no account for us to delete."
      sections={[
        {
          id: "instead",
          title: "What you can delete",
          body: (
            <>
              <p>
                Everything the app saves is on your phone. To remove it, clear the app’s data or uninstall the app. The
                steps are on <a href="/delete-data/">Delete your data</a>.
              </p>
              <p>
                If you’ve emailed us, you can ask us to delete your messages:{" "}
                <ContactEmail subject="Delete my data" />.
              </p>
            </>
          ),
        },
        {
          id: "later",
          title: "If accounts are ever added",
          body: (
            <p>
              We’ll add a way to delete your account and its data, both inside the app and on this page, in the same
              release.
            </p>
          ),
        },
      ]}
    />
  );
}
