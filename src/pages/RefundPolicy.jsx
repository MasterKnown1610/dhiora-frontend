import '../App.css'

export default function RefundPolicy() {
  return (
    <main style={{ padding: '4rem 0', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <article className="section" data-animate>
          <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Refund Policy</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>1. Payment Types</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              Dhiora GoldPro accepts payments for the following services:
            </p>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>Registration Fee:</strong> A one-time fee required to create and activate your account</li>
              <li><strong>Subscription Fee:</strong> Recurring payments for premium features or subscription plans (if applicable)</li>
            </ul>
            <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
              All payments are processed securely through Razorpay, our payment gateway partner. We do not store 
              your complete payment card information on our servers.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>2. Refund Eligibility</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              Refunds may be considered under the following circumstances:
            </p>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', marginTop: '1.5rem' }}>2.1 Eligible Refund Cases</h3>
            <ul style={{ marginBottom: '1rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>Technical Issues:</strong> If you experience significant technical problems that prevent you from using core app features, and we are unable to resolve the issue within 48 hours</li>
              <li><strong>Duplicate Payments:</strong> If you are charged multiple times for the same transaction due to a system error</li>
              <li><strong>Unauthorized Transactions:</strong> If a payment was made without your authorization and you report it within 7 days</li>
              <li><strong>Service Unavailability:</strong> If the app or specific paid features are unavailable for an extended period (more than 72 hours) due to our technical issues</li>
            </ul>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', marginTop: '1.5rem' }}>2.2 Time Limit for Refund Requests</h3>
            <p style={{ lineHeight: '1.8' }}>
              Refund requests must be submitted within <strong>7 days</strong> of the original payment date. 
              Requests submitted after this period may not be eligible for a refund, except in cases of duplicate 
              payments or unauthorized transactions.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>3. Non-Refundable Cases</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              The following situations are generally not eligible for refunds:
            </p>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li><strong>Change of Mind:</strong> Refunds will not be provided if you simply change your mind after making a payment</li>
              <li><strong>User Inactivity:</strong> Non-usage of the app or paid features does not qualify for a refund</li>
              <li><strong>Policy Violations:</strong> If your account is suspended or terminated due to violation of our Terms of Service or community guidelines</li>
              <li><strong>Partial Usage:</strong> If you have used the app or accessed paid features, partial refunds are not available</li>
              <li><strong>Expired Time Limit:</strong> Refund requests submitted more than 7 days after the payment date (except for duplicate/unauthorized transactions)</li>
              <li><strong>Third-Party Issues:</strong> Issues caused by your device, internet connection, or third-party services are not eligible for refunds</li>
            </ul>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>4. Refund Process</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              To request a refund, please follow these steps:
            </p>
            <ol style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li style={{ marginBottom: '0.75rem' }}>
                <strong>Contact Support:</strong> Send an email to{' '}
                <a href="mailto:support@dhiora.com" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
                  support@dhiora.com
                </a>{' '}
                with the subject line "Refund Request"
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <strong>Provide Transaction Details:</strong> Include the following information in your email:
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                  <li>Transaction ID (from Razorpay receipt or payment confirmation email)</li>
                  <li>Date and amount of the payment</li>
                  <li>Reason for refund request</li>
                  <li>Your registered email address or mobile number</li>
                </ul>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <strong>Review Process:</strong> Our support team will review your request within 2-3 business days
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <strong>Refund Processing:</strong> If approved, refunds will be processed within 7-10 business days
              </li>
              <li>
                <strong>Refund Method:</strong> The refund will be credited to the original payment method used for the transaction
              </li>
            </ol>
            <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
              <strong>Note:</strong> The time taken for the refund to reflect in your account may vary depending on 
              your bank or payment provider. Typically, it takes 7-10 business days from the date of approval.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>5. Cancellation Policy</h2>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', marginTop: '1.5rem' }}>5.1 Subscription Cancellation</h3>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              If you have an active subscription, you can cancel it at any time through the app settings or by 
              contacting our support team. Cancellation will take effect at the end of your current billing period.
            </p>
            <ul style={{ marginBottom: '1rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li>Cancellation does not automatically entitle you to a refund for the current billing period</li>
              <li>You will continue to have access to subscription features until the end of the paid period</li>
              <li>No further charges will be made after cancellation</li>
            </ul>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', marginTop: '1.5rem' }}>5.2 Partial Refunds</h3>
            <p style={{ lineHeight: '1.8' }}>
              Partial refunds for unused subscription periods are generally not available unless required by law 
              or in exceptional circumstances at our sole discretion. Each case will be evaluated individually.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>6. Dispute Resolution</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              If you are not satisfied with our refund decision, you may:
            </p>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li>Request a detailed explanation of the decision by replying to the support email</li>
              <li>Provide additional information or documentation to support your case</li>
              <li>Escalate the matter by contacting us again with "Refund Appeal" in the subject line</li>
            </ul>
            <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
              We are committed to fair and transparent resolution of all refund requests and will work with you 
              to reach a satisfactory outcome.
            </p>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>7. Contact Information</h2>
            <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
              For refund requests, questions, or concerns regarding this Refund Policy, please contact us:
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
                <strong>Subject Line:</strong> Refund Request
              </p>
              <p style={{ lineHeight: '1.8' }}>
                <strong>Response Time:</strong> We aim to respond to all refund requests within 2-3 business days
              </p>
            </div>
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem' }}>8. Policy Updates</h2>
            <p style={{ lineHeight: '1.8' }}>
              We reserve the right to update this Refund Policy at any time. Changes will be posted within the app 
              and the "Last Updated" date will be revised accordingly. Continued use of Dhiora GoldPro after policy 
              updates constitutes acceptance of the revised terms.
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}

