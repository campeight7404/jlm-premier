import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { FileText, Upload, CheckCircle, Info } from "lucide-react";
import { useState } from "react";

export function PlaceOrder() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    serviceType: "",
    transactionType: "",
    propertyAddress: "",
    propertyCity: "",
    propertyState: "",
    propertyZip: "",
    complexity: "",
    urgency: "",
    additionalNotes: "",
  });

  const [files, setFiles] = useState<FileList | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(e.target.files);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This is where Make automation would be triggered
    // For now, we'll just simulate success
    console.log("Order submission:", formData, files);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        companyName: "",
        contactName: "",
        contactEmail: "",
        contactPhone: "",
        serviceType: "",
        transactionType: "",
        propertyAddress: "",
        propertyCity: "",
        propertyState: "",
        propertyZip: "",
        complexity: "",
        urgency: "",
        additionalNotes: "",
      });
      setFiles(null);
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
          <h1 className="text-4xl md:text-5xl mb-6">Place an Order</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Submit your order details below. We'll review your request and get back to you promptly with confirmation and next steps.
          </p>
        </div>
      </section>

      {/* Order Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <Card className="border-green-500 bg-green-50">
              <CardContent className="pt-8 text-center">
                <CheckCircle className="mx-auto mb-4 text-green-600" size={64} />
                <h2 className="text-2xl mb-4 text-green-900">Order Submitted Successfully!</h2>
                <p className="text-green-800 mb-4">
                  Thank you for your order. We'll review your request and contact you shortly.
                </p>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="space-y-8">
                {/* Company & Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Company & Contact Information</CardTitle>
                    <CardDescription>
                      Tell us who you are and where we can reach you
                    </CardDescription>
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
                  </CardContent>
                </Card>

                {/* Service Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Service Details</CardTitle>
                    <CardDescription>
                      What type of service do you need?
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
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
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="transactionType">Transaction Type *</Label>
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
                            <SelectItem value="cash-sale">Cash Sale</SelectItem>
                            <SelectItem value="heloc">HELOC</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="complexity">Estimated Complexity *</Label>
                        <Select
                          value={formData.complexity}
                          onValueChange={(value) => handleSelectChange("complexity", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select complexity" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="expanded">Expanded</SelectItem>
                            <SelectItem value="complex">Complex</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                          Standard: Single borrower, single property • Expanded: Multiple parties • Complex: Trusts, estates, multiple parcels
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="urgency">Priority/Urgency *</Label>
                        <Select
                          value={formData.urgency}
                          onValueChange={(value) => handleSelectChange("urgency", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select urgency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Standard (3-5 business days)</SelectItem>
                            <SelectItem value="rush">Rush (1-2 business days)</SelectItem>
                            <SelectItem value="urgent">Urgent (Same day)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Property Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Property Information</CardTitle>
                    <CardDescription>
                      Where is the property located?
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="propertyAddress">Property Address *</Label>
                      <Input
                        id="propertyAddress"
                        name="propertyAddress"
                        value={formData.propertyAddress}
                        onChange={handleInputChange}
                        placeholder="123 Main Street"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="propertyCity">City *</Label>
                        <Input
                          id="propertyCity"
                          name="propertyCity"
                          value={formData.propertyCity}
                          onChange={handleInputChange}
                          placeholder="Chicago"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="propertyState">State *</Label>
                        <Select
                          value={formData.propertyState}
                          onValueChange={(value) => handleSelectChange("propertyState", value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            {states.map((state) => (
                              <SelectItem key={state} value={state}>
                                {state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="propertyZip">ZIP Code *</Label>
                        <Input
                          id="propertyZip"
                          name="propertyZip"
                          value={formData.propertyZip}
                          onChange={handleInputChange}
                          placeholder="60601"
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Additional Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Additional Information</CardTitle>
                    <CardDescription>
                      Provide any additional details or attach supporting documents
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="additionalNotes">Additional Notes</Label>
                      <Textarea
                        id="additionalNotes"
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleInputChange}
                        placeholder="Any special instructions, requirements, or additional details we should know..."
                        rows={5}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fileUpload">Attach Documents (Optional)</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-accent transition-colors">
                        <Upload className="mx-auto mb-2 text-gray-400" size={32} />
                        <p className="text-sm text-muted-foreground mb-2">
                          Upload contracts, purchase agreements, or other supporting documents
                        </p>
                        <Input
                          id="fileUpload"
                          type="file"
                          onChange={handleFileChange}
                          multiple
                          className="max-w-xs mx-auto"
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB per file)
                        </p>
                      </div>
                      {files && files.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm">
                            <strong>{files.length}</strong> file(s) selected
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Important Notice */}
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-900">
                      <Info size={20} />
                      Important Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-blue-900">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="flex-shrink-0 mt-0.5" size={16} />
                        <span>This form is for order intake only. Pricing will be confirmed based on your specific requirements.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="flex-shrink-0 mt-0.5" size={16} />
                        <span>All vendor fees for Transaction Coordination are paid by title companies through disbursement.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="flex-shrink-0 mt-0.5" size={16} />
                        <span>We will contact you within 24 hours to confirm your order and provide next steps.</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Submit Button */}
                <div className="flex justify-center">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-lg px-12"
                  >
                    <FileText className="mr-2" size={20} />
                    Submit Order
                  </Button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
