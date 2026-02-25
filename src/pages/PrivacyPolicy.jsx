import '../App.css'

export default function PrivacyPolicy() {
  return (
    <main style={{ padding: '4rem 0', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <article className="section" data-animate>
          <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Privacy Policy</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>1. Introduction</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              At Dhiora GoldPro, we value your privacy and are committed to protecting your personal information. 
              This Privacy Policy describes how we collect, use, store, and protect your data when you use our 
              mobile application ("App"). By using Dhiora GoldPro, you agree to the collection and use of information 
              in accordance with this policy.
            </p>
            <p style={{ lineHeight: '1.8' }}>
              This policy applies to all users of Dhiora GoldPro, a mobile application available on the Google Play Store 
              for Android devices, operated by Dhiora Groups as a Sole Proprietorship based in India.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>2. Information We Collect</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              We collect the following types of information to provide and improve our services:
            </p>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', marginTop: '1.5rem' }}>2.1 Personal Information</h3>
            <ul style={{ marginBottom: '1rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>Name:</strong> Your full name as provided during account registration</li>
              <li><strong>Email Address:</strong> Your email address for account authentication and communication</li>
              <li><strong>Mobile Number:</strong> Your phone number for account verification and support</li>
              <li><strong>Profile Photo:</strong> Optional profile picture that you may choose to upload</li>
            </ul>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', marginTop: '1.5rem' }}>2.2 Device and Technical Information</h3>
            <ul style={{ marginBottom: '1rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>Device Information:</strong> Device model, operating system version, unique device identifiers</li>
              <li><strong>Advertising ID:</strong> Device advertising identifier for personalized advertising</li>
              <li><strong>App Usage Data:</strong> Information about how you interact with the app, features used, and performance metrics</li>
            </ul>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', marginTop: '1.5rem' }}>2.3 Payment Information</h3>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              When you make payments through our app, payment information is processed securely through Razorpay, 
              our payment gateway partner. <strong>We do NOT store your full card details, CVV, or complete payment 
              information on our servers.</strong> All payment transactions are encrypted and handled by Razorpay in 
              compliance with PCI DSS standards.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>3. Purpose of Data Collection</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              We use the collected information for the following purposes:
            </p>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>Account Creation and Authentication:</strong> To create and manage your user account</li>
              <li><strong>Providing App Features:</strong> To deliver the core functionality and services of Dhiora GoldPro</li>
              <li><strong>Payment Processing:</strong> To process registration fees, subscription fees, and other transactions securely</li>
              <li><strong>Customer Support:</strong> To respond to your inquiries, provide technical support, and address your concerns</li>
              <li><strong>Improving App Performance:</strong> To analyze usage patterns, identify bugs, and enhance user experience</li>
              <li><strong>Advertising:</strong> To display relevant advertisements through Google AdMob and measure ad performance</li>
            </ul>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>4. Advertising Disclosure</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              Dhiora GoldPro uses Google AdMob to display advertisements within the app. AdMob may collect:
            </p>
            <ul style={{ marginBottom: '1rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li>Device identifiers (such as Advertising ID)</li>
              <li>IP address</li>
              <li>App usage data related to ad interactions</li>
              <li>Demographic and interest data (if available)</li>
            </ul>
            <p style={{ lineHeight: '1.8' }}>
              You can manage your ad personalization preferences through your device settings. For more information 
              about how Google uses data, please visit{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" 
                 style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
                Google's Privacy Policy
              </a>.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>5. Data Sharing</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              <strong>We do NOT sell your personal data to third parties.</strong> However, we may share your information 
              with the following entities for the purposes described in this policy:
            </p>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>Razorpay:</strong> For secure payment processing. Razorpay's privacy practices are governed by their own privacy policy.</li>
              <li><strong>Google AdMob:</strong> For advertising services. Google's data practices are subject to Google's Privacy Policy.</li>
              <li><strong>Legal Authorities:</strong> When required by law, court order, or government regulation, or to protect our rights and the safety of our users.</li>
            </ul>
            <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
              All third-party service providers are contractually obligated to protect your data and use it only for 
              the specified purposes.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>6. Data Security</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              We implement reasonable security measures to protect your personal information:
            </p>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>HTTPS Encryption:</strong> All data transmitted between your device and our servers is encrypted using HTTPS/TLS protocols</li>
              <li><strong>Secure Storage:</strong> Personal data is stored on secure servers with access controls</li>
              <li><strong>Regular Security Audits:</strong> We conduct periodic security assessments to identify and address vulnerabilities</li>
            </ul>
            <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
              While we strive to protect your data, no method of transmission over the internet or electronic storage 
              is 100% secure. We cannot guarantee absolute security, but we are committed to maintaining industry-standard 
              security practices.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>7. Account Deletion</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              You have the right to request deletion of your account and associated personal data at any time. 
              To request account deletion, please contact us at{' '}
              <a href="mailto:support@dhiora.com" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
                support@dhiora.com
              </a>.
            </p>
            <p style={{ lineHeight: '1.8' }}>
              Upon receiving your deletion request, we will process it within a reasonable timeframe (typically within 
              30 days). Please note that we may retain certain information as required by law, for legal compliance, 
              or to resolve disputes, even after account deletion.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>8. Children's Privacy</h2>
            <p style={{ lineHeight: '1.8' }}>
              Dhiora GoldPro is not intended for use by children under the age of 13. We do not knowingly collect 
              personal information from children under 13. If we become aware that we have collected personal information 
              from a child under 13 without parental consent, we will take steps to delete such information promptly. 
              If you believe we have collected information from a child under 13, please contact us immediately at{' '}
              <a href="mailto:support@dhiora.com" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
                support@dhiora.com
              </a>.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>9. Policy Updates</h2>
            <p style={{ lineHeight: '1.8' }}>
              We may update this Privacy Policy from time to time to reflect changes in our practices, technology, 
              legal requirements, or other factors. We will notify you of any material changes by:
            </p>
            <ul style={{ marginTop: '1rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li>Posting the updated policy within the app</li>
              <li>Updating the "Last Updated" date at the top of this policy</li>
              <li>Providing in-app notifications for significant changes (where applicable)</li>
            </ul>
            <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
              Your continued use of Dhiora GoldPro after any changes to this Privacy Policy constitutes your acceptance 
              of the updated policy.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>10. Contact Information</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, 
              please contact us:
            </p>
            <div style={{ 
              background: 'var(--color-surface)', 
              padding: '1.5rem', 
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              marginTop: '1rem'
            }}>
              <p style={{ marginBottom: '0.5rem', lineHeight: '1.8' }}>
                <strong>Email:</strong>{' '}
                <a href="mailto:support@dhiora.com" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
                  support@dhiora.com
                </a>
              </p>
              <p style={{ marginBottom: '0.5rem', lineHeight: '1.8' }}>
                <strong>App Name:</strong> Dhiora GoldPro
              </p>
              <p style={{ lineHeight: '1.8' }}>
                <strong>Business Type:</strong> Sole Proprietorship (India)
              </p>
            </div>
          </section>
        </article>
      </div>
    </main>
  )
}

