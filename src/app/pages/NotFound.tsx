import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="mb-8">
          <h1 className="text-9xl text-primary mb-4">404</h1>
          <h2 className="text-3xl mb-4 text-gray-900">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            Sorry, we couldn't find the page you're looking for. It may have been moved or doesn't exist.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Home className="mr-2" size={18} />
              Back to Home
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2" size={18} />
            Go Back
          </Button>
        </div>

        <div className="mt-12 pt-12 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <Link to="/services" className="text-primary hover:underline">Services</Link>
            <Link to="/pricing" className="text-primary hover:underline">Pricing</Link>
            <Link to="/about" className="text-primary hover:underline">About Us</Link>
            <Link to="/contact" className="text-primary hover:underline">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}