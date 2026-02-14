import { Link, useLocation } from "react-router";
import { Home, Info, Briefcase, Mail, FileText, ChevronRight, MapPin, HelpCircle } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";

export function Sidebar() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/about", label: "About", icon: Info },
    { path: "/services", label: "Services", icon: Briefcase },
    { path: "/service-area", label: "Service Area", icon: MapPin },
    { path: "/faq", label: "FAQ", icon: HelpCircle },
    { path: "/contact", label: "Contact", icon: Mail },
  ];

  return (
    <div className="flex flex-col h-full bg-card border-r border-border">
      {/* Logo Section */}
      <div className="p-6 border-b border-border">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold transition-transform group-hover:scale-105">
            JLM
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-foreground text-base">JLM Premier</span>
            <span className="text-xs text-muted-foreground">Closing Services</span>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
                active
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon size={20} className={cn(
                "transition-colors",
                active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
              )} />
              <span className="font-medium">{item.label}</span>
              {active && (
                <ChevronRight size={16} className="ml-auto text-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* CTA Section */}
      <div className="p-4 border-t border-border space-y-3">
        <Link to="/get-started">
          <Button className="w-full bg-primary hover:bg-primary/90 shadow-md">
            <FileText size={18} className="mr-2" />
            Get Started
          </Button>
        </Link>
        
        <div className="bg-muted rounded-lg p-3">
          <p className="text-xs text-muted-foreground text-center">
            RESPA Compliant • Midwest & FL
          </p>
        </div>
      </div>
    </div>
  );
}