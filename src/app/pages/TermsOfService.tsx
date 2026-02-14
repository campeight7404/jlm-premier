import { FileText, Shield, AlertCircle, Scale, Ban } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Link } from "react-router";

export function TermsOfService() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText size={32} />
            <h1 className="text-4xl md:text-5xl">Terms of Service</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl">
            Please read these terms carefully before using our services. By using JLM Premier services, you agree to be bound by these terms.
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Last Updated: February 14, 2026
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {/* Introduction */}
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed mb-3">
                  These Terms of Service ("Terms") govern your use of services provided by JLM Premier Closing Services ("JLM Premier," "we," "us," or "our"). By accessing our website, placing orders, or using our services, you ("Client," "you," or "your") agree to comply with and be bound by these Terms.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If you do not agree to these Terms, please do not use our services.
                </p>
              </CardContent>
            </Card>

            {/* Services Description */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">Services Provided</h2>
              </div>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Service Channels</h3>
                    <p className="text-muted-foreground mb-2">
                      JLM Premier provides three service channels:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li><strong>Property Reports:</strong> Property research, ownership verification, lien identification, and document retrieval</li>
                      <li><strong>Transaction & Curative Coordination:</strong> Closing scheduling, borrower/lender coordination, payoff coordination support, lien release coordination support, and document execution coordination</li>
                      <li><strong>Closing Coordination Only:</strong> Closing scheduling, notary coordination, borrower scheduling, and logistics coordination</li>
                    </ul>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="text-amber-600 flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="text-sm font-semibold text-amber-900 mb-1">Important Service Limitations</p>
                        <p className="text-sm text-amber-900">
                          JLM Premier is an independent coordination vendor. We do NOT perform settlement functions, escrow services, title insurance underwriting, legal services, or fund disbursement. All settlement services are performed by licensed title insurance companies or attorney agents.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Service Standards</h3>
                    <p className="text-muted-foreground">
                      We strive to provide accurate, timely services but do not guarantee specific outcomes. Property reports are based on available public records at the time of research. Coordination services are dependent on cooperation from third parties including title companies, lenders, borrowers, and government agencies.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* RESPA Compliance */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">RESPA Compliance & Legal Structure</h2>
              </div>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Independent Vendor Status</h3>
                    <p className="text-muted-foreground">
                      JLM Premier operates as an independent vendor providing coordination and property reporting services. Our fees are paid for services actually performed and rendered—not as referral fees or kickbacks. This structure ensures compliance with the Real Estate Settlement Procedures Act (RESPA) Section 8.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">No Partnerships or Joint Ventures</h3>
                    <p className="text-muted-foreground">
                      JLM Premier does not maintain partnerships, joint ventures, or affiliated business arrangements with title companies, lenders, or other settlement service providers. We operate independently and clients are free to choose any licensed settlement provider.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Client Acknowledgment</h3>
                    <p className="text-muted-foreground">
                      By using our services, you acknowledge and agree that:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>JLM Premier provides coordination services only</li>
                      <li>Settlement, escrow, and title insurance functions are performed by licensed third parties of your choosing</li>
                      <li>Fees paid to JLM Premier are for coordination services rendered, not referrals</li>
                      <li>You are free to select any title company or settlement provider</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Client Obligations */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Client Obligations</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    As a client, you agree to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Provide accurate, complete, and timely information necessary for service delivery</li>
                    <li>Respond promptly to requests for additional information or clarification</li>
                    <li>Ensure you have proper authorization to submit transaction information and documents</li>
                    <li>Comply with all applicable federal, state, and local laws and regulations</li>
                    <li>Pay fees in accordance with agreed-upon pricing and payment terms</li>
                    <li>Maintain confidentiality of login credentials and account access</li>
                    <li>Use our services only for lawful business purposes</li>
                    <li>Not misrepresent our services or relationship to third parties</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Fees and Payment */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Fees and Payment</h2>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Pricing</h3>
                    <p className="text-muted-foreground">
                      Fees vary by state, service channel, and transaction complexity. Pricing is provided upon request and confirmed before service delivery begins. All fees are non-refundable once work has commenced unless otherwise agreed in writing.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Payment Terms</h3>
                    <p className="text-muted-foreground">
                      Payment is due upon completion of services unless alternative payment terms have been established. We accept payment via check, wire transfer, ACH, or other agreed-upon methods. Accounts with unpaid balances may be subject to late fees and service suspension.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Disputed Charges</h3>
                    <p className="text-muted-foreground">
                      If you dispute any charges, you must notify us in writing within 30 days of the invoice date. We will work with you to resolve any billing disputes promptly and fairly.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Intellectual Property */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Intellectual Property</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    All content on our website, including text, graphics, logos, and software, is the property of JLM Premier or its licensors and is protected by copyright and trademark laws. Reports and documents we deliver to you are for your business use related to the specific transaction.
                  </p>
                  <p className="text-muted-foreground">
                    You may not reproduce, distribute, or create derivative works from our website content or proprietary materials without express written permission.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Limitation of Liability */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Scale className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">Limitation of Liability</h2>
              </div>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm font-semibold text-red-900 mb-2">IMPORTANT LIMITATION</p>
                    <p className="text-sm text-red-900">
                      TO THE MAXIMUM EXTENT PERMITTED BY LAW, JLM PREMIER SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOST PROFITS, LOST DATA, OR BUSINESS INTERRUPTION, ARISING FROM OR RELATED TO OUR SERVICES.
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground mb-3">
                      Our total liability for any claim arising from our services shall not exceed the fees paid by you for the specific service giving rise to the claim.
                    </p>
                    <p className="text-muted-foreground mb-3">
                      We are not liable for:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>Errors in public records or information provided by third parties</li>
                      <li>Delays caused by title companies, lenders, borrowers, government agencies, or other third parties</li>
                      <li>Actions or omissions of settlement providers, notaries, or other professionals</li>
                      <li>Changes in laws, regulations, or market conditions</li>
                      <li>Force majeure events beyond our reasonable control</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">No Warranty</h3>
                    <p className="text-muted-foreground">
                      Services are provided "as is" without warranties of any kind, express or implied. We do not guarantee specific outcomes, transaction closings, or error-free services. You acknowledge that real estate transactions involve inherent risks and uncertainties.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Indemnification */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Indemnification</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">
                    You agree to indemnify, defend, and hold harmless JLM Premier, its officers, employees, and agents from any claims, liabilities, damages, losses, or expenses (including reasonable attorneys' fees) arising from: (a) your use of our services; (b) your violation of these Terms; (c) your violation of any law or regulation; or (d) your violation of any third-party rights.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Data and Confidentiality */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Data and Confidentiality</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    We maintain confidentiality of transaction information and client data in accordance with our <Link to="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link> and applicable laws. However, you acknowledge that we may share information with title companies, lenders, borrowers, and other parties as necessary to provide coordination services.
                  </p>
                  <p className="text-muted-foreground">
                    Both parties agree to maintain confidentiality of proprietary business information learned through the business relationship.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Termination */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Ban className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">Termination</h2>
              </div>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    Either party may terminate the business relationship at any time with written notice. However, termination does not affect:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>Obligations for services already ordered or in progress</li>
                    <li>Payment obligations for completed services</li>
                    <li>Provisions of these Terms that by their nature should survive termination (including confidentiality, limitation of liability, and dispute resolution)</li>
                  </ul>
                  <p className="text-muted-foreground mt-3">
                    We reserve the right to refuse service or terminate accounts that violate these Terms or engage in fraudulent, abusive, or illegal conduct.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Dispute Resolution */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Dispute Resolution</h2>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Informal Resolution</h3>
                    <p className="text-muted-foreground">
                      If a dispute arises, the parties agree to first attempt to resolve it through good-faith negotiation. Please contact us at info@jlmpremier.com to initiate dispute resolution.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Governing Law</h3>
                    <p className="text-muted-foreground">
                      These Terms are governed by and construed in accordance with the laws of the state where JLM Premier is organized, without regard to conflict of law principles.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Venue</h3>
                    <p className="text-muted-foreground">
                      Any legal action arising from these Terms or our services must be brought in the state or federal courts located in the jurisdiction where JLM Premier maintains its principal place of business.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Modifications */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Modifications to Terms</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">
                    We reserve the right to modify these Terms at any time. Updated Terms will be posted on our website with a revised "Last Updated" date. Continued use of our services after changes constitutes acceptance of the modified Terms. Material changes will be communicated to active clients via email when practicable.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Miscellaneous */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Miscellaneous Provisions</h2>
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Entire Agreement</h3>
                    <p className="text-sm text-muted-foreground">
                      These Terms, together with our Privacy Policy and any written service agreements, constitute the entire agreement between you and JLM Premier.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Severability</h3>
                    <p className="text-sm text-muted-foreground">
                      If any provision of these Terms is found to be unenforceable, the remaining provisions shall remain in full force and effect.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Waiver</h3>
                    <p className="text-sm text-muted-foreground">
                      Failure to enforce any provision does not constitute a waiver of that provision or any other provision.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Assignment</h3>
                    <p className="text-sm text-muted-foreground">
                      You may not assign or transfer your rights or obligations under these Terms without our written consent. We may assign these Terms in connection with a merger, acquisition, or sale of assets.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-1">No Third-Party Beneficiaries</h3>
                    <p className="text-sm text-muted-foreground">
                      These Terms are for the benefit of you and JLM Premier only and do not create rights for any third party.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Questions About These Terms</h2>
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    If you have questions about these Terms of Service, please contact us:
                  </p>
                  <div className="space-y-2">
                    <p className="text-foreground">
                      <strong>JLM Premier Closing Services</strong>
                    </p>
                    <p className="text-muted-foreground">
                      Email: <a href="mailto:info@jlmpremier.com" className="text-accent hover:underline">info@jlmpremier.com</a>
                    </p>
                    <p className="text-muted-foreground">
                      Phone: <a href="tel:+12193417534" className="text-accent hover:underline">(219) 341-7534</a>
                    </p>
                    <p className="text-muted-foreground">
                      Or visit our <Link to="/contact" className="text-accent hover:underline">Contact page</Link>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Acceptance */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <p className="text-sm text-blue-900 font-semibold mb-2">
                  BY USING JLM PREMIER SERVICES, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE BOUND BY THESE TERMS OF SERVICE.
                </p>
                <p className="text-sm text-blue-900">
                  If you do not agree to these Terms, please do not use our services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}