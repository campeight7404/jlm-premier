import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { FileText, DollarSign, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function GetStarted() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl mb-6">Get Started with JLM Premier</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose how you'd like to proceed with your closing coordination needs.
          </p>
        </div>
      </section>

      {/* Options Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Request Quote */}
            <Card className="border-2 hover:border-accent transition-all hover:shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="text-accent" size={32} />
                </div>
                <CardTitle className="text-2xl mb-2">Request Pricing Information</CardTitle>
                <CardDescription className="text-base">
                  Get customized pricing tailored to your specific needs and volume
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>Best for:</strong>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="flex-shrink-0 mt-0.5 text-accent" size={16} />
                      <span>New clients exploring our services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="flex-shrink-0 mt-0.5 text-accent" size={16} />
                      <span>Companies evaluating service options</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="flex-shrink-0 mt-0.5 text-accent" size={16} />
                      <span>Organizations seeking volume pricing</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4">
                  <Link to="/request-quote">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-lg py-6">
                      Request a Quote
                      <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Place Order */}
            <Card className="border-2 border-primary shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-white" size={32} />
                </div>
                <CardTitle className="text-2xl mb-2">Place an Order</CardTitle>
                <CardDescription className="text-base">
                  Submit an order for immediate processing and confirmation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>Best for:</strong>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="flex-shrink-0 mt-0.5 text-primary" size={16} />
                      <span>Existing clients with established pricing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="flex-shrink-0 mt-0.5 text-primary" size={16} />
                      <span>Active transactions ready to move forward</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="flex-shrink-0 mt-0.5 text-primary" size={16} />
                      <span>Time-sensitive closing coordination needs</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4">
                  <Link to="/place-order">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-lg py-6">
                      Place an Order
                      <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Not sure which option is right for you?
            </p>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact Us for Guidance
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Service Overview */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Our Service Channels</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Three specialized services designed to meet your specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-accent" size={24} />
                </div>
                <CardTitle className="text-xl">Property Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Comprehensive property reporting for lenders, brokers, and attorneys
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-accent">
              <CardHeader>
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-white" size={24} />
                </div>
                <CardTitle className="text-xl">Transaction Coordination</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Full-service coordination for lenders and brokers
                </p>
                <p className="text-xs text-accent font-semibold">Most Popular</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-accent" size={24} />
                </div>
                <CardTitle className="text-xl">Closing Coordination</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Streamlined closing logistics for title companies
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg">
                Learn More About Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}