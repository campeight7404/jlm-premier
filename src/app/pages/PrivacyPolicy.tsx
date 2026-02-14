import { Shield, Lock, Eye, UserCheck, FileText, Mail } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Link } from "react-router";

export function PrivacyPolicy() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={32} />
            <h1 className="text-4xl md:text-5xl">Privacy Policy</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl">
            Your privacy and data security are important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Last Updated: February 14, 2026
          </p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {/* Introduction */}
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  JLM Premier Closing Services ("JLM Premier," "we," "us," or "our") respects your privacy and is committed to protecting your personal information. This Privacy Policy describes how we collect, use, disclose, and safeguard information when you use our website and services.
                </p>
              </CardContent>
            </Card>

            {/* Information We Collect */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">Information We Collect</h2>
              </div>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Personal Information</h3>
                    <p className="text-muted-foreground mb-2">
                      When you use our services, we may collect:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>Name, email address, phone number, and business contact information</li>
                      <li>Company name and professional credentials</li>
                      <li>Transaction-related information (property addresses, loan details, borrower names)</li>
                      <li>Documents you submit through our order placement system</li>
                      <li>Payment and billing information</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Automatically Collected Information</h3>
                    <p className="text-muted-foreground mb-2">
                      When you visit our website, we may automatically collect:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>IP address and browser type</li>
                      <li>Device information and operating system</li>
                      <li>Pages visited and time spent on our website</li>
                      <li>Referring website addresses</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Third-Party Information</h3>
                    <p className="text-muted-foreground">
                      We may receive information about you from title companies, lenders, borrowers, and other parties involved in transactions we coordinate.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* How We Use Information */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">How We Use Your Information</h2>
              </div>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    We use collected information for the following purposes:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Providing and delivering the services you request</li>
                    <li>Processing transactions and coordinating closings</li>
                    <li>Communicating with you about orders, services, and transaction status</li>
                    <li>Responding to your inquiries and providing customer support</li>
                    <li>Sending administrative information, updates, and service notifications</li>
                    <li>Processing payments and maintaining billing records</li>
                    <li>Improving our website, services, and customer experience</li>
                    <li>Complying with legal obligations and regulatory requirements</li>
                    <li>Preventing fraud and ensuring security</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Information Sharing */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">Information Sharing and Disclosure</h2>
              </div>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Service Providers and Transaction Parties</h3>
                    <p className="text-muted-foreground">
                      We share information with title companies, lenders, attorneys, borrowers, notaries, and other parties as necessary to complete the transactions and services you request. This sharing is essential to our coordination services.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Business Service Providers</h3>
                    <p className="text-muted-foreground">
                      We may share information with trusted third-party service providers who assist us in operating our website, conducting business, and providing services (such as payment processors, cloud storage providers, and automation platforms). These providers are contractually obligated to maintain confidentiality.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Legal Requirements</h3>
                    <p className="text-muted-foreground">
                      We may disclose information when required by law, court order, or governmental regulation, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Business Transfers</h3>
                    <p className="text-muted-foreground">
                      In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity.
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900">
                      <strong>We do not sell your personal information to third parties.</strong> We only share information as described in this policy or with your explicit consent.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Data Security */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">Data Security</h2>
              </div>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    We implement appropriate technical and organizational measures to protect your information:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Secure, encrypted transmission of data (SSL/TLS)</li>
                    <li>Access controls and authentication requirements</li>
                    <li>Regular security assessments and updates</li>
                    <li>Secure document storage and handling procedures</li>
                    <li>Employee training on data privacy and security</li>
                  </ul>
                  <p className="text-muted-foreground mt-4">
                    While we strive to protect your information, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security but maintain industry-standard practices to safeguard your data.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Data Retention */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Data Retention</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">
                    We retain personal information for as long as necessary to provide services, comply with legal obligations, resolve disputes, and enforce our agreements. Transaction records and documents are typically retained for 7 years or as required by applicable law. When information is no longer needed, we securely delete or anonymize it.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Your Rights */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Your Privacy Rights</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    Depending on your location, you may have certain rights regarding your personal information:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li><strong>Access:</strong> Request access to the personal information we hold about you</li>
                    <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                    <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal retention requirements)</li>
                    <li><strong>Restriction:</strong> Request restriction of processing in certain circumstances</li>
                    <li><strong>Portability:</strong> Request a copy of your information in a portable format</li>
                    <li><strong>Objection:</strong> Object to certain processing activities</li>
                  </ul>
                  <p className="text-muted-foreground mt-4">
                    To exercise these rights, please contact us at info@jlmpremier.com. We will respond to your request within a reasonable timeframe and as required by applicable law.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Cookies */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Cookies and Tracking Technologies</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-3">
                    We may use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie settings through your browser preferences. Note that disabling cookies may limit some website functionality.
                  </p>
                  <p className="text-muted-foreground">
                    We do not use third-party advertising cookies or tracking for marketing purposes.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Third-Party Links */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Third-Party Websites</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">
                    Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Children's Privacy */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Children's Privacy</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">
                    Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Changes to Policy */}
            <div>
              <h2 className="text-3xl mb-4 text-foreground">Changes to This Privacy Policy</h2>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">
                    We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will post the updated policy on this page with a revised "Last Updated" date. We encourage you to review this policy periodically. Continued use of our services after changes constitutes acceptance of the updated policy.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Mail className="text-accent" size={28} />
                <h2 className="text-3xl text-foreground">Contact Us</h2>
              </div>
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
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
          </div>
        </div>
      </section>
    </div>
  );
}