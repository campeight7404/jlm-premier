import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { FileText, Users, Clock, CheckCircle, Building2, FileSearch, UserCheck, Calendar, Shield } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";

export function Services() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Three specialized service channels designed to meet the specific needs of lenders, brokers, attorneys, and title companies across the Midwest and Florida.
          </p>
        </div>
      </section>

      {/* Service Channels Tabs */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="channelA" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-8 h-auto">
              <TabsTrigger value="channelA" className="py-4">
                <div className="flex flex-col items-center gap-2">
                  <FileText size={24} />
                  <span>Property Reports</span>
                </div>
              </TabsTrigger>
              <TabsTrigger value="channelB" className="py-4">
                <div className="flex flex-col items-center gap-2">
                  <Users size={24} />
                  <span>Transaction Coordination</span>
                </div>
              </TabsTrigger>
              <TabsTrigger value="channelC" className="py-4">
                <div className="flex flex-col items-center gap-2">
                  <Clock size={24} />
                  <span>Closing Coordination</span>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* Channel A Content */}
            <TabsContent value="channelA">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                    <FileText className="text-accent" size={32} />
                  </div>
                  <h2 className="text-3xl mb-4 text-foreground">Property Reports</h2>
                  <p className="text-xl text-muted-foreground mb-6">
                    Comprehensive property reporting services for lenders, brokers, and attorneys who need reliable title and lien information.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Ideal For:</h3>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Mortgage Lenders
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Mortgage Brokers
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Real Estate Attorneys
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Private Lenders
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Turnaround:</h3>
                      <p className="text-muted-foreground">Typical delivery: 24-48 hours</p>
                    </div>
                  </div>

                  <Link to="/place-order">
                    <Button className="bg-accent hover:bg-accent/90">Place an Order</Button>
                  </Link>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileSearch size={20} />
                        Services Included
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Ownership verification</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Lien identification</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Mortgage verification</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Property tax verification</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Public record document retrieval</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-blue-50 border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-blue-900">
                        <Shield size={20} />
                        Pricing Available Upon Request
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-blue-900">
                        Pricing varies by state tier and complexity level. Request a quote for pricing tailored to your specific needs.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Channel B Content */}
            <TabsContent value="channelB">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mb-6">
                    <Users className="text-white" size={32} />
                  </div>
                  <h2 className="text-3xl mb-4 text-foreground">Transaction & Curative Coordination</h2>
                  <div className="inline-block bg-accent/20 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    Most Popular
                  </div>
                  <p className="text-xl text-muted-foreground mb-6">
                    Comprehensive transaction coordination services for lenders and brokers.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Ideal For:</h3>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Mortgage Lenders
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Mortgage Brokers
                        </li>
                      </ul>
                    </div>
                  </div>

                  <Link to="/place-order">
                    <Button className="bg-accent hover:bg-accent/90">Place an Order</Button>
                  </Link>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <UserCheck size={20} />
                        Services Included
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Closing scheduling coordination</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Borrower and lender coordination</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Payoff coordination support</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Lien release coordination support</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Document execution coordination</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 border-green-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-900">
                        <Shield size={20} />
                        RESPA Compliant Structure
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        All vendor fees are paid for services performed and are not referral fees. This structure ensures full compliance with RESPA regulations.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-blue-50 border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-blue-900">
                        <Shield size={20} />
                        Pricing Available Upon Request
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-blue-900">
                        Pricing varies by state tier, transaction type, and complexity. Request a quote for pricing tailored to your specific needs.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Channel C Content */}
            <TabsContent value="channelC">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                    <Clock className="text-accent" size={32} />
                  </div>
                  <h2 className="text-3xl mb-4 text-foreground">Closing Coordination Only</h2>
                  <p className="text-xl text-muted-foreground mb-6">
                    Streamlined closing logistics coordination services designed for title companies seeking efficient scheduling support.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Ideal For:</h3>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Title Companies
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          Settlement Agencies
                        </li>
                      </ul>
                    </div>
                  </div>

                  <Link to="/place-order">
                    <Button className="bg-accent hover:bg-accent/90">Place an Order</Button>
                  </Link>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar size={20} />
                        Services Included
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Closing scheduling</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Notary coordination</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Borrower scheduling</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                          <span>Closing logistics coordination</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted border-accent/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Building2 size={20} />
                        Ideal For
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Perfect for title companies that need support with closing logistics but handle their own curative and coordination work.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        This service focuses exclusively on the final closing event coordination, allowing your team to focus on title work and underwriting.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-blue-50 border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-blue-900">
                        <Shield size={20} />
                        Pricing Available Upon Request
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-blue-900">
                        Pricing varies by state tier and complexity level. Request a quote for pricing tailored to your specific needs.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact us today to discuss which service channel is right for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/place-order">
              <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 text-lg px-8">
                Place an Order
              </Button>
            </Link>
            <Link to="/request-quote">
              <Button size="lg" variant="outline" className="border-white bg-white text-gray-900 hover:bg-white/90 text-lg px-8">
                Request Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}