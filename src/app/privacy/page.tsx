import { business } from "@/data/business";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy Policy", "How Kriyavanta Technologies handles project enquiries and website information.", "/privacy");

export default function Privacy() {
  return (
    <>
      <header className="page-header"><div className="shell"><h1>Privacy policy</h1><p>How Kriyavanta Technologies handles information when you visit this site or get in touch.</p></div></header>
      <div className="section shell reading-copy privacy-copy">
        <section><h2>Project enquiries</h2><p>The enquiry form prepares a WhatsApp link in your browser. This website does not submit the form to a Kriyavanta server or save its contents in a database. When you continue, your details are included in the link sent to WhatsApp to prepare the draft.</p>
          <p>If you contact me through WhatsApp, email or phone, I use the information you share to respond, discuss your requirements and keep a record of project correspondence.</p></section>
        <section><h2>Website hosting and external links</h2><p>The hosting provider may process technical request information to deliver and maintain the website. This site does not include analytics or advertising trackers. External sites, including WhatsApp, LinkedIn and GitHub, handle information under their own privacy policies.</p></section>
        <section><h2>Questions about your information</h2><p>To ask about the information you shared or request a correction or deletion, email <a href={`mailto:${business.email}`}>{business.email}</a>.</p></section>
      </div>
    </>
  );
}
