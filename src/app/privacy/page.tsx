import type { Metadata } from "next";

// Draft: the text in square brackets and the whole notice need a legal check before the site goes live.
export const metadata: Metadata = {
  title: "Privacy notice",
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <article className="legal">
      <h1>Privacy notice</h1>
      <p className="legal-draft">Draft for legal review. Items in square brackets are still to be confirmed.</p>

      <h2>Who we are</h2>
      <p>
        Stefto Global is part of the Stefto Group. Stefto is the trade name of Incredible Management Services (India)
        Private Limited. The company responsible for your data is [UK company registration details], at [Belfast office
        address].
      </p>

      <h2>What we collect from this website</h2>
      <ul>
        <li>Your name, work email, company and the service you ask about, when you send the contact form.</li>
      </ul>
      <p>This site sets no advertising or analytics cookies.</p>

      <h2>Why we use it</h2>
      <p>
        We use your contact details to answer your enquiry and to arrange a call. Our legal basis is our legitimate
        interest in replying to people who write to us, or taking steps at your request before a contract.
      </p>

      <h2>Who sees it</h2>
      <p>
        Your enquiry is read by Stefto staff in the UK and India. Data sent from the UK to India is covered by [transfer
        terms confirmed]. We do not sell your data.
      </p>

      <h2>How long we keep it</h2>
      <p>We keep enquiries for [retention period], then delete them unless you become a client.</p>

      <h2>Client data</h2>
      <p>
        Accounting records that clients share with us are handled under a separate written agreement, and we sign an NDA
        before we receive any.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask for a copy of your data, ask us to correct or delete it, or object to how we use it. Write to{" "}
        <a href="mailto:enquiries@stefto.co.uk">enquiries@stefto.co.uk</a>. If you are in the UK and are not happy with our
        answer, you can complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner&apos;s Office</a>.
      </p>
    </article>
  );
}
