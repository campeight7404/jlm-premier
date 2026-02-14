import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { RequestQuote } from "./pages/RequestQuote";
import { PlaceOrder } from "./pages/PlaceOrder";
import { GetStarted } from "./pages/GetStarted";
import { Contact } from "./pages/Contact";
import { ServiceArea } from "./pages/ServiceArea";
import { FAQ } from "./pages/FAQ";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsOfService } from "./pages/TermsOfService";
import { NotFound } from "./pages/NotFound";
import { RootLayout } from "./components/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "request-quote", Component: RequestQuote },
      { path: "place-order", Component: PlaceOrder },
      { path: "get-started", Component: GetStarted },
      { path: "contact", Component: Contact },
      { path: "service-area", Component: ServiceArea },
      { path: "faq", Component: FAQ },
      { path: "privacy-policy", Component: PrivacyPolicy },
      { path: "terms-of-service", Component: TermsOfService },
      { path: "*", Component: NotFound },
    ],
  },
]);