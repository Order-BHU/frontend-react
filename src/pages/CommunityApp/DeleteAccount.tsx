import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  COMMUNITY_SUPPORT_EMAIL,
  COMMUNITY_SUPPORT_PHONE,
} from "@/constants/communityApp";

const MAIL = `mailto:${COMMUNITY_SUPPORT_EMAIL}?subject=${encodeURIComponent(
  "Delete my account"
)}&body=${encodeURIComponent("Please delete the Order account for this email address.")}`;

/** Google Play needs a page that says how to delete an account without the app. */
export default function DeleteAccount() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Delete your Order account
        </h1>
        <p className="text-gray-600 mb-8">
          For the Order app and for accounts on bhuorder.com.
        </p>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8 text-gray-700 leading-relaxed">
          <Section title="In the Order app">
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Open the app and go to the last tab: Account, You, Shop or
                Community.
              </li>
              <li>Scroll to the end and tap Delete account.</li>
              <li>Enter your password and tap Delete my account.</li>
            </ol>
            <p className="mt-4">
              It is deleted straight away. If you have an unfinished order or
              delivery, finish it first. If you manage a community, email us to
              hand it over or close it.
            </p>
          </Section>

          <Section title="Without the app, or for a bhuorder.com account">
            <p>
              Email us from the address on your account, with the subject
              &quot;Delete my account&quot;. We&apos;ll delete it within 30 days and
              tell you when it&apos;s done.
            </p>
            <a
              href={MAIL}
              className="mt-4 inline-flex min-h-[48px] items-center rounded-lg bg-[#C4531A] px-5 font-semibold text-white transition-colors hover:bg-[#A84413]"
            >
              Email {COMMUNITY_SUPPORT_EMAIL}
            </a>
            <p className="mt-4">
              Or call{" "}
              <a className="underline" href={`tel:${COMMUNITY_SUPPORT_PHONE}`}>
                {COMMUNITY_SUPPORT_PHONE}
              </a>
              .
            </p>
          </Section>

          <Section title="What is deleted">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Your name, email address, phone number, photo, password, saved
                addresses, saved shops and notifications.
              </li>
              <li>
                For riders: your vehicle, plate number, bank account and
                location.
              </li>
              <li>
                For shop owners: your shop closes, and its photos, menu,
                address, phone number and bank account are deleted.
              </li>
            </ul>
          </Section>

          <Section title="What we keep">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Past orders, payments and star ratings, for the shops&apos; and
                communities&apos; records. Your name, phone number and address
                are taken out. A shop&apos;s name stays on its past orders.
              </li>
              <li>
                A security log of account changes, which can include an IP
                address.
              </li>
              <li>
                Backups, for up to 14 days for app accounts. Paystack keeps its
                own records of payments.
              </li>
            </ul>
          </Section>

          <p>
            Our{" "}
            <Link className="underline" to="/privacy-policy">
              Privacy Policy
            </Link>{" "}
            says more about how we use your information.
          </p>
        </div>
      </div>
    </div>
  );
}

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
    {children}
  </section>
);
