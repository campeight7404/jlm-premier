import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { CheckCircle, Shield, TrendingUp, Users, FileText, Clock, Award, Globe } from "lucide-react";

export function Home() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Regional Closing Coordination & Property Reports
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Reliable, predictable, and compliant closing services for lenders, brokers, attorneys, and title companies in the Midwest and Florida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/get-started">
                <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 text-lg px-8">
                  Get Started
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-white bg-white text-gray-900 hover:bg-white/90 text-lg px-8">
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-muted border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Shield className="mx-auto mb-2 text-accent" size={32} />
              <p className="text-sm text-muted-foreground">RESPA Compliant</p>
            </div>
            <div className="text-center">
              <Globe className="mx-auto mb-2 text-accent" size={32} />
              <p className="text-sm text-muted-foreground">Midwest & Florida</p>
            </div>
            <div className="text-center">
              <Clock className="mx-auto mb-2 text-accent" size={32} />
              <p className="text-sm text-muted-foreground">24-48 Hour Reports</p>
            </div>
            <div className="text-center">
              <Award className="mx-auto mb-2 text-accent" size={32} />
              <p className="text-sm text-muted-foreground">Licensed Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Three specialized service channels designed to meet your specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Channel A */}
            <Card className="border-2 hover:border-accent transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="text-accent" size={24} />
                </div>
                <CardTitle className="text-2xl">Property Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Comprehensive property reporting services for lenders, brokers, and attorneys.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Ownership verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Lien identification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Property tax verification</span>
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Turnaround:</strong> 24-48 hours
                </p>
                <Link to="/services">
                  <Button variant="outline" className="w-full mt-4">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Channel B */}
            <Card className="border-2 border-accent shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-white" size={24} />
                </div>
                <CardTitle className="text-2xl">Transaction & Curative Coordination</CardTitle>
                <CardDescription>Most Popular</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Full-service coordination for lenders and brokers.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Closing scheduling coordination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Payoff coordination support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Document execution coordination</span>
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Most Popular Service</strong>
                </p>
                <Link to="/services">
                  <Button className="w-full mt-4 bg-accent hover:bg-accent/90">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Channel C */}
            <Card className="border-2 hover:border-accent transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="text-accent" size={24} />
                </div>
                <CardTitle className="text-2xl">Closing Coordination Only</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Streamlined closing logistics for title companies.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Closing scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Notary coordination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <span className="text-sm">Borrower scheduling</span>
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Ideal For:</strong> Title companies
                </p>
                <Link to="/services">
                  <Button variant="outline" className="w-full mt-4">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Why Choose JLM Premier?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We deliver predictable, compliant, and efficient services that make your job easier
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <Shield className="text-accent mb-4" size={32} />
              <h3 className="text-xl mb-2">RESPA Compliant</h3>
              <p className="text-muted-foreground">
                Vendor-based revenue model ensures full compliance with federal and state regulations.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <Globe className="text-accent mb-4" size={32} />
              <h3 className="text-xl mb-2">Midwest & Florida Coverage</h3>
              <p className="text-muted-foreground">
                Serving 11 states across the Midwest region, Tennessee, Kentucky, and Florida with competitive pricing and local expertise.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <TrendingUp className="text-accent mb-4" size={32} />
              <h3 className="text-xl mb-2">Predictable Pricing</h3>
              <p className="text-muted-foreground">
                Transparent tier-based pricing model with no hidden fees or surprises.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <Clock className="text-accent mb-4" size={32} />
              <h3 className="text-xl mb-2">Fast Turnaround</h3>
              <p className="text-muted-foreground">
                Property reports delivered in 24-48 hours with reliable coordination timelines.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <Users className="text-accent mb-4" size={32} />
              <h3 className="text-xl mb-2">Expert Support</h3>
              <p className="text-muted-foreground">
                Dedicated coordination specialists who understand the mortgage and title industry.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <Award className="text-accent mb-4" size={32} />
              <h3 className="text-xl mb-2">Licensed Partners</h3>
              <p className="text-muted-foreground">
                All settlement services performed by licensed title companies or attorney agents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            Ready to Streamline Your Closing Process?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join lenders, brokers, and title companies across the nation who trust JLM Premier for reliable closing coordination.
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