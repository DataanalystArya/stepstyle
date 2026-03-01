import { motion } from "motion/react";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >
      <h2 className="font-display text-xl font-bold text-foreground mb-4">
        {title}
      </h2>
      <div className="font-body text-sm text-muted-foreground leading-relaxed space-y-3">
        {children}
      </div>
    </motion.section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
          Legal
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-4 font-body text-muted-foreground">
          Last updated: March 1, 2026
        </p>
        <div
          className="mt-4 h-1 w-16 rounded-full"
          style={{ background: "oklch(0.72 0.16 55)" }}
        />
      </motion.div>

      <div className="bg-card border border-border rounded-2xl p-8">
        <Section title="1. Information We Collect">
          <p>
            When you use StepStyle, we may collect the following information:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Personal Information:</strong> Name, phone number, email
              address, and delivery address when you place an order.
            </li>
            <li>
              <strong>Usage Data:</strong> Pages visited, products viewed, and
              browser/device information to improve your experience.
            </li>
            <li>
              <strong>Communication Data:</strong> Messages sent to us via
              WhatsApp or email.
            </li>
          </ul>
        </Section>

        <Section title="2. How We Use Your Information">
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Process and fulfil your orders</li>
            <li>Communicate with you about your orders and delivery status</li>
            <li>
              Improve our website, products, and customer service experience
            </li>
            <li>
              Send occasional promotional messages (only with your consent)
            </li>
            <li>Comply with legal obligations</li>
          </ul>
        </Section>

        <Section title="3. Sharing Your Information">
          <p>
            We do not sell or rent your personal information to third parties.
            We may share your information with:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Delivery Partners:</strong> To fulfil and deliver your
              orders to your address.
            </li>
            <li>
              <strong>Payment Processors:</strong> For secure payment processing
              (we do not store card details).
            </li>
            <li>
              <strong>Legal Authorities:</strong> When required by law or to
              protect our rights.
            </li>
          </ul>
        </Section>

        <Section title="4. Data Security">
          <p>
            We take the security of your data seriously. We implement
            industry-standard measures to protect your personal information,
            including:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Encrypted connections (HTTPS) for all web transactions</li>
            <li>Restricted access to personal data within our team</li>
            <li>Regular security reviews and updates</li>
          </ul>
          <p>
            However, no method of transmission over the internet is 100% secure.
            We encourage you to use strong passwords and keep your account
            credentials confidential.
          </p>
        </Section>

        <Section title="5. Cookies">
          <p>
            Our website uses cookies to enhance your browsing experience.
            Cookies help us remember your cart contents, preferences, and login
            state. You can disable cookies in your browser settings, but this
            may affect some features of the site.
          </p>
        </Section>

        <Section title="6. Your Rights">
          <p>You have the right to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your personal data</li>
            <li>Opt out of marketing communications at any time</li>
          </ul>
        </Section>

        <Section title="7. Contact Us">
          <p>
            If you have any questions about this Privacy Policy or how we handle
            your data, please contact us:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>WhatsApp:</strong> +91 93514 69466
            </li>
            <li>
              <strong>Email:</strong> support@stepstyle.in
            </li>
          </ul>
        </Section>
      </div>
    </main>
  );
}
