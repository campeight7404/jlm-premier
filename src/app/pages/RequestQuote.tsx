import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { DollarSign, FileText, Users, Clock, CheckCircle, Info } from "lucide-react";
import { useState } from "react";
import { Badge } from "../components/ui/badge";

export function RequestQuote() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    serviceType: "",
    transactionType: "",
    propertyState: "",
    estimatedVolume: "",
    additionalInfo: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Quote request:", formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        companyName: "",
        contactName: "",
        contactEmail: "",
        contactPhone: "",
        serviceType: "",
        transactionType: "",
        propertyState: "",
        estimatedVolume: "",
        additionalInfo: "",
      });
    }, 3000);
  };

  const states = [
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
    "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
    "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
    "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
    "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", "DC"
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-6">Request Pricing Information</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Get customized pricing tailored to your specific needs, state requirements, and transaction volume.
          </p>
        </div>
      </section>

      {/* Pricing Overview */}
      <section className="py-12 bg-muted border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl mb-2">Our Pricing Structure</h2>
            <p className="text-muted-foreground">Transparent, tier-based pricing customized to your requirements</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="text-accent" size={24} />
                </div>
                <CardTitle>Property Reports</CardTitle>
                <CardDescription>Comprehensive property reporting</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Pricing varies by state tier and complexity level
                </p>
                <Badge variant="outline">Turnaround: 24-48 hours</Badge>
              </CardContent>
            </Card>

            <Card className="border-accent shadow-md">
              <CardHeader>
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-white" size={24} />
                </div>
                <CardTitle>Transaction Coordination</CardTitle>
                <CardDescription>Full-service coordination</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Vendor fees paid by title companies via disbursement
                </p>
                <Badge className="bg-accent">Most Popular</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="text-accent" size={24} />
                </div>
                <CardTitle>Closing Coordination</CardTitle>
                <CardDescription>Streamlined closing logistics</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Designed for title companies needing scheduling support
                </p>
                <Badge variant="outline">Flexible pricing</Badge>
              </CardContent>
            </Card>
          </div>

          <Card className="max-w-3xl mx-auto bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-900">
                <Info size={20} />
                Pricing Factors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-900">
                <div>
                  <p className="font-semibold mb-2">State Tiers:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Tier 1: Standard regulatory states</li>
                    <li>• Tier 2: Moderate complexity states</li>
                    <li>• Tier 3: Attorney/high regulation states</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold mb-2">Complexity Levels:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Standard: Single borrower, single property</li>
                    <li>• Expanded: Multiple parties</li>
                    <li>• Complex: Trusts, estates, multiple parcels</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quote Request Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl mb-4">Request Your Custom Quote</h2>
            <p className="text-muted-foreground">
              Fill out the form below and we'll provide detailed pricing information tailored to your needs.
            </p>
          </div>

          {submitted ? (
            <Card className="border-green-500 bg-green-50">
              <CardContent className="pt-8 text-center">
                <CheckCircle className="mx-auto mb-4 text-green-600" size={64} />
                <h3 className="text-2xl mb-4 text-green-900">Request Submitted Successfully!</h3>
                <p className="text-green-800 mb-4">
                  Thank you for your interest. We'll send you detailed pricing information within 24 hours.
                </p>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Your Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="ABC Title Company"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactName">Contact Person *</Label>
                      <Input
                        id="contactName"
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleInputChange}
                        placeholder="John Smith"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail">Email Address *</Label>
                      <Input
                        id="contactEmail"
                        name="contactEmail"
                        type="email"
                        value={formData.contactEmail}
                        onChange={handleInputChange}
                        placeholder="john.smith@example.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactPhone">Phone Number *</Label>
                      <Input
                        id="contactPhone"
                        name="contactPhone"
                        type="tel"
                        value={formData.contactPhone}
                        onChange={handleInputChange}
                        placeholder="(555) 123-4567"
                        required
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6 mt-6">
                    <h3 className="text-lg font-semibold mb-4">Service Requirements</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-2">
                        <Label htmlFor="serviceType">Service Type *</Label>
                        <Select
                          value={formData.serviceType}
                          onValueChange={(value) => handleSelectChange("serviceType", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select service type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="property-reports">Property Reports</SelectItem>
                            <SelectItem value="transaction-coordination">Transaction & Curative Coordination</SelectItem>
                            <SelectItem value="closing-coordination">Closing Coordination Only</SelectItem>
                            <SelectItem value="multiple">Multiple Services</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="transactionType">Primary Transaction Type *</Label>
                        <Select
                          value={formData.transactionType}
                          onValueChange={(value) => handleSelectChange("transactionType", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select transaction type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="purchase">Purchase</SelectItem>
                            <SelectItem value="refinance">Refinance</SelectItem>
                            <SelectItem value="mixed">Mixed</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="propertyState">Primary State(s) *</Label>
                        <Select
                          value={formData.propertyState}
                          onValueChange={(value) => handleSelectChange("propertyState", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select primary state" />
                          </SelectTrigger>
                          <SelectContent>
                            {states.map((state) => (
                              <SelectItem key={state} value={state}>
                                {state}
                              </SelectItem>
                            ))}
                            <SelectItem value="multiple">Multiple States</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="estimatedVolume">Estimated Monthly Volume</Label>
                        <Select
                          value={formData.estimatedVolume}
                          onValueChange={(value) => handleSelectChange("estimatedVolume", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select volume (optional)" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1-5">1-5 transactions</SelectItem>
                            <SelectItem value="6-15">6-15 transactions</SelectItem>
                            <SelectItem value="16-30">16-30 transactions</SelectItem>
                            <SelectItem value="31-50">31-50 transactions</SelectItem>
                            <SelectItem value="50+">50+ transactions</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                          Volume pricing available for higher volumes
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="additionalInfo">Additional Information</Label>
                    <Textarea
                      id="additionalInfo"
                      name="additionalInfo"
                      value={formData.additionalInfo}
                      onChange={handleInputChange}
                      placeholder="Tell us more about your needs, special requirements, or any questions you have..."
                      rows={4}
                    />
                  </div>

                  <div className="flex justify-center pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-accent hover:bg-accent/90 text-lg px-12"
                    >
                      <DollarSign className="mr-2" size={20} />
                      Request Pricing
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </form>
          )}
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl mb-4">Why Request a Custom Quote?</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div>
              <CheckCircle className="mx-auto mb-3 text-green-600" size={32} />
              <h4 className="font-semibold mb-2">State-Specific Pricing</h4>
              <p className="text-sm text-muted-foreground">
                Pricing tailored to your state's regulatory requirements
              </p>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Volume Discounts</h4>
              <p className="text-sm text-muted-foreground">
                Special pricing for high-volume clients
              </p>
            </div>
            <div>
              <CheckCircle className="mx-auto mb-3 text-green-600" size={32} />
              <h4 className="font-semibold mb-2">Custom Packages</h4>
              <p className="text-sm text-muted-foreground">
                Bundled services designed for your workflow
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}