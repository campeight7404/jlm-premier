import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { HelpCircle, Shield, Clock, DollarSign, FileText, Users } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";

export function FAQ() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle size={32} />
            <h1 className="text-4xl md:text-5xl">Frequently Asked Questions</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl">
            Everything you need to know about our services, compliance structure, and how we work with you.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {/* RESPA Compliance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="text-accent" />
                  RESPA Compliance & Legal Structure
                </CardTitle>
                <CardDescription>Understanding our compliant business model</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How is JLM Premier RESPA compliant?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground mb-3">
                        JLM Premier operates as an independent vendor providing coordination and property reporting services. We do NOT perform settlement, escrow, or title insurance functions. All settlement services are performed by licensed title insurance companies or attorney agents.
                      </p>
                      <p className="text-muted-foreground">
                        Our vendor fees are paid for services actually rendered—not referral fees. This structure ensures full compliance with RESPA (Real Estate Settlement Procedures Act) Section 8, which prohibits kickbacks and referral fees but allows payment for services performed.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>What services does JLM Premier NOT provide?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground mb-2">
                        To maintain RESPA compliance, JLM Premier does NOT:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                        <li>Perform settlement or escrow functions</li>
                        <li>Issue title insurance policies</li>
                        <li>Act as a title insurance agent</li>
                        <li>Disburse closing funds</li>
                        <li>Hold earnest money deposits</li>
                        <li>Provide legal advice or legal services</li>
                      </ul>
                      <p className="text-muted-foreground mt-3">
                        We coordinate and facilitate—we don't execute regulated settlement functions.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>Can I use JLM Premier with any title company?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Yes! As an independent coordination vendor, you can use JLM Premier services regardless of which title company or attorney you work with. We coordinate with your chosen settlement provider to ensure smooth transaction execution.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>How are your fees structured?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Our fees are service-based charges for coordination and reporting work performed. Pricing varies by state, service channel, and transaction complexity. All fees are disclosed upfront and paid for actual services rendered—never as referral fees. Request a quote to receive pricing specific to your needs.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Service Delivery */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="text-accent" />
                  Service Delivery & Timelines
                </CardTitle>
                <CardDescription>What to expect when working with us</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-5">
                    <AccordionTrigger>What is the typical turnaround time for property reports?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Most property reports are delivered within 24-48 hours of order placement. Complex properties or those in counties with limited online access may take slightly longer. Rush services may be available upon request—contact us for details.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-6">
                    <AccordionTrigger>How quickly can you schedule a closing?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Closing scheduling timelines vary based on borrower availability, lender requirements, and title company schedules. We work efficiently to coordinate all parties and typically schedule closings within 3-7 business days of receiving all necessary information, though expedited scheduling is often possible.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-7">
                    <AccordionTrigger>What information do you need to place an order?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground mb-2">
                        Required information varies by service channel:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                        <li><strong>Property Reports:</strong> Property address, borrower name, transaction type</li>
                        <li><strong>Transaction Coordination:</strong> All of the above plus lender contact, loan details, title company information</li>
                        <li><strong>Closing Coordination:</strong> Borrower contact info, closing package, preferred closing dates/times</li>
                      </ul>
                      <p className="text-muted-foreground mt-3">
                        Use our <Link to="/place-order" className="text-accent hover:underline">Place an Order</Link> form to submit all required details and documents.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-8">
                    <AccordionTrigger>Do you provide services on weekends?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        While our standard business hours are Monday-Friday, we can accommodate weekend closings and urgent requests when needed. Contact us directly to discuss weekend or after-hours service availability for your specific needs.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Coverage & Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="text-accent" />
                  Coverage & Pricing
                </CardTitle>
                <CardDescription>Service areas and cost information</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-9">
                    <AccordionTrigger>What states do you serve?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground mb-3">
                        JLM Premier provides services in 11 states: Minnesota, Iowa, Wisconsin, Missouri, Illinois, Indiana, Michigan, Ohio, Tennessee, Kentucky, and Florida. Pricing varies by state based on market conditions and local requirements.
                      </p>
                      <p className="text-muted-foreground">
                        View our <Link to="/service-area" className="text-accent hover:underline">Service Area</Link> page for a detailed coverage map.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-10">
                    <AccordionTrigger>Why does pricing vary by state?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        State-level variations in recording fees, document access costs, county filing requirements, and local market conditions all impact our service costs. Some states have higher complexity levels requiring additional research or coordination time. We maintain competitive pricing while ensuring quality service across all markets.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-11">
                    <AccordionTrigger>How do I get a price quote?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Visit our <Link to="/request-quote" className="text-accent hover:underline">Request Pricing</Link> page to submit details about your needs. We'll provide a detailed quote based on your specific state, service channel, and transaction type. Quotes are typically delivered within one business day.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-12">
                    <AccordionTrigger>Do you offer volume discounts?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Yes! We offer customized pricing for high-volume clients and can create monthly billing arrangements. Contact us to discuss your volume and we'll create a pricing structure that works for your business.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Working with JLM Premier */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="text-accent" />
                  Working with JLM Premier
                </CardTitle>
                <CardDescription>Getting started and ongoing support</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-13">
                    <AccordionTrigger>How do I get started?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground mb-3">
                        Getting started is simple:
                      </p>
                      <ol className="list-decimal list-inside space-y-2 text-muted-foreground ml-4">
                        <li>Review our <Link to="/services" className="text-accent hover:underline">Services</Link> page to choose the right service channel</li>
                        <li><Link to="/request-quote" className="text-accent hover:underline">Request a quote</Link> for your specific needs</li>
                        <li>Once pricing is confirmed, <Link to="/place-order" className="text-accent hover:underline">place an order</Link> through our online form</li>
                        <li>We'll confirm receipt and begin work immediately</li>
                      </ol>
                      <p className="text-muted-foreground mt-3">
                        No long-term contracts required—order services as needed.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-14">
                    <AccordionTrigger>What types of businesses do you work with?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground mb-2">
                        We work with various real estate and lending professionals:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                        <li>Mortgage lenders (banks, credit unions, direct lenders)</li>
                        <li>Mortgage brokers</li>
                        <li>Real estate attorneys</li>
                        <li>Title companies</li>
                        <li>Settlement agencies</li>
                        <li>Private lenders</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-15">
                    <AccordionTrigger>How do I communicate with you during a transaction?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        We maintain clear communication through email (info@jlmpremier.com) and can integrate with your preferred project management tools. For clients using Notion, QuickBooks, or Make automation, we can coordinate workflows through those platforms for seamless integration with your existing processes.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-16">
                    <AccordionTrigger>What if I need to cancel or modify an order?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Contact us as soon as possible if you need to modify or cancel an order. If work has not yet begun, we can typically accommodate changes or cancellations. If work is already in progress, fees may apply based on work completed. We're flexible and will work with you to find a fair solution.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Technical & Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="text-accent" />
                  Documents & Technical Questions
                </CardTitle>
                <CardDescription>File handling and integrations</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-17">
                    <AccordionTrigger>How do you deliver completed reports and documents?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Reports and documents are delivered via secure email in PDF format. For clients with Notion, Google Workspace, or other integrated systems, we can deliver directly to your preferred platform. We can also accommodate specific delivery methods to match your workflow requirements.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-18">
                    <AccordionTrigger>What file formats do you accept for document uploads?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Our order placement system accepts common file formats including PDF, DOC/DOCX, JPG/PNG, and XLS/XLSX. Maximum file size is 25MB per file. If you have larger files or alternative formats, contact us and we'll accommodate your needs.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-19">
                    <AccordionTrigger>Do you integrate with automation tools?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Yes! We can integrate with platforms like Make (formerly Integromat), Zapier, Notion, Google Workspace, and QuickBooks. This allows for automated order placement, document routing, and status updates. Contact us to discuss specific integration needs for your workflow.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-20">
                    <AccordionTrigger>Is my data secure?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        We take data security seriously. All documents and personal information are transmitted via secure, encrypted connections. We maintain confidentiality of all client and borrower information in accordance with industry standards and legal requirements. See our <Link to="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link> for complete details.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Card className="bg-accent/5 border-accent/20">
              <CardContent className="pt-6">
                <HelpCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-2xl mb-3 text-foreground">Still have questions?</h3>
                <p className="text-muted-foreground mb-6">
                  We're here to help. Contact us directly and we'll answer any questions you have.
                </p>
                <Link to="/contact">
                  <Button className="bg-accent hover:bg-accent/90">
                    Contact Us
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}