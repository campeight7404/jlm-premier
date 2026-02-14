import { Card, CardContent } from "../components/ui/card";
import { Target, Eye, Award, TrendingUp, Shield, Globe, Users, CheckCircle } from "lucide-react";

export function About() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-6">About JLM Premier</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            A regional vendor providing contract closing coordination, curative coordination support, and property reporting services to the mortgage and title industry across the Midwest and Florida.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6 text-foreground">Who We Are</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">JLM Premier</strong> is a dedicated provider of closing coordination, curative support, and property reporting services for the mortgage and title insurance industry.
                </p>
                <p>
                  We partner with mortgage lenders, mortgage brokers, attorney closing offices, and title insurance companies to streamline the closing process and deliver timely, accurate property information.
                </p>
                <p>
                  As an independent coordination vendor, we focus exclusively on coordination and reporting services. All settlement, escrow, and title insurance functions are performed by licensed title insurance companies or attorney agents, ensuring proper regulatory oversight and consumer protection.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Globe className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">Regional Coverage</h3>
                      <p className="text-muted-foreground">Providing services across 11 states in the Midwest region and Florida.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">Compliance First</h3>
                      <p className="text-muted-foreground">Vendor-based model ensures RESPA compliance and regulatory adherence.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">Licensed Partners</h3>
                      <p className="text-muted-foreground">All settlement services performed by licensed title companies or attorney agents.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-2 border-accent">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Target className="text-white" size={24} />
                </div>
                <h2 className="text-2xl mb-4">Our Mission</h2>
                <p className="text-muted-foreground">
                  To provide reliable, predictable, and compliant closing coordination and property reporting services that improve efficiency for lenders, brokers, attorneys, and title companies while maintaining strict regulatory compliance.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Eye className="text-white" size={24} />
                </div>
                <h2 className="text-2xl mb-4">Our Vision</h2>
                <p className="text-muted-foreground">
                  To become a trusted coordination and property reporting vendor for lenders, brokers, and title companies in our service area, known for our compliance, reliability, and operational excellence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Competitive Advantages */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Why Choose JLM Premier</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Expertise and reliability you can count on for every transaction
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-accent" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Transparent Pricing</h3>
                <p className="text-muted-foreground">
                  Clear, tier-based pricing structure with no hidden fees, allowing you to plan and budget with confidence.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-accent" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Regional Service</h3>
                <p className="text-muted-foreground">
                  One trusted partner across 11 states, simplifying your vendor relationships and ensuring consistency in our coverage area.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-accent" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">RESPA Compliant</h3>
                <p className="text-muted-foreground">
                  Our vendor-based service model is designed to ensure full compliance with federal and state regulations.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-accent" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Responsive Service</h3>
                <p className="text-muted-foreground">
                  Dedicated support team ready to handle transactions of any size or complexity, with the flexibility to grow with your needs.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-accent" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Fast Turnaround</h3>
                <p className="text-muted-foreground">
                  Efficient processes designed to meet tight deadlines without compromising accuracy or compliance.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-accent" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Industry Expertise</h3>
                <p className="text-muted-foreground">
                  Deep knowledge of mortgage lending, title insurance regulations, and closing processes across our 11-state service area.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Context */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Our Commitment to Excellence</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Serving the mortgage and title industry with professionalism and precision
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-muted-foreground text-center leading-relaxed">
              Serving the Midwest region and Florida, JLM Premier understands the unique requirements and regulatory environments of each jurisdiction. Our experience serving lenders, brokers, attorneys, and title companies has equipped us with the knowledge and systems to deliver consistent, high-quality service regardless of transaction complexity or location.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}