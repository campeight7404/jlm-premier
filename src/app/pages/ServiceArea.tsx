import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { CheckCircle, MapPin } from "lucide-react";
import { useState } from "react";

// State groupings by pricing tier (colors only, no explicit tier mentions)
const stateTiers = {
  tier1: ['MN', 'IA', 'WI', 'MO', 'IL', 'IN', 'MI', 'OH', 'TN', 'KY', 'FL'],
  tier2: [] as string[],
  tier3: [] as string[],
};

export function ServiceArea() {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const getStateColor = (stateCode: string) => {
    if (stateTiers.tier1.includes(stateCode)) return "#10b981"; // Green - Tier 1
    if (stateTiers.tier2.includes(stateCode)) return "#f59e0b"; // Amber - Tier 2
    if (stateTiers.tier3.includes(stateCode)) return "#ef4444"; // Red - Tier 3
    return "#d1d5db"; // Gray - Not served
  };

  const getStateHoverColor = (stateCode: string) => {
    if (stateTiers.tier1.includes(stateCode)) return "#059669";
    if (stateTiers.tier2.includes(stateCode)) return "#d97706";
    if (stateTiers.tier3.includes(stateCode)) return "#dc2626";
    return "#9ca3af";
  };

  // Simplified US map with state codes positioned approximately
  const stateData = [
    { code: 'AL', name: 'Alabama', x: 680, y: 450 },
    { code: 'AK', name: 'Alaska', x: 150, y: 550 },
    { code: 'AZ', name: 'Arizona', x: 250, y: 400 },
    { code: 'AR', name: 'Arkansas', x: 570, y: 420 },
    { code: 'CA', name: 'California', x: 150, y: 350 },
    { code: 'CO', name: 'Colorado', x: 350, y: 320 },
    { code: 'CT', name: 'Connecticut', x: 870, y: 240 },
    { code: 'DE', name: 'Delaware', x: 840, y: 300 },
    { code: 'FL', name: 'Florida', x: 780, y: 520 },
    { code: 'GA', name: 'Georgia', x: 740, y: 450 },
    { code: 'HI', name: 'Hawaii', x: 300, y: 550 },
    { code: 'ID', name: 'Idaho', x: 250, y: 220 },
    { code: 'IL', name: 'Illinois', x: 620, y: 320 },
    { code: 'IN', name: 'Indiana', x: 670, y: 320 },
    { code: 'IA', name: 'Iowa', x: 550, y: 280 },
    { code: 'KS', name: 'Kansas', x: 480, y: 350 },
    { code: 'KY', name: 'Kentucky', x: 700, y: 360 },
    { code: 'LA', name: 'Louisiana', x: 580, y: 480 },
    { code: 'ME', name: 'Maine', x: 900, y: 180 },
    { code: 'MD', name: 'Maryland', x: 820, y: 310 },
    { code: 'MA', name: 'Massachusetts', x: 880, y: 230 },
    { code: 'MI', name: 'Michigan', x: 680, y: 260 },
    { code: 'MN', name: 'Minnesota', x: 520, y: 220 },
    { code: 'MS', name: 'Mississippi', x: 620, y: 460 },
    { code: 'MO', name: 'Missouri', x: 570, y: 350 },
    { code: 'MT', name: 'Montana', x: 330, y: 180 },
    { code: 'NE', name: 'Nebraska', x: 450, y: 300 },
    { code: 'NV', name: 'Nevada', x: 200, y: 320 },
    { code: 'NH', name: 'New Hampshire', x: 880, y: 210 },
    { code: 'NJ', name: 'New Jersey', x: 850, y: 280 },
    { code: 'NM', name: 'New Mexico', x: 330, y: 420 },
    { code: 'NY', name: 'New York', x: 830, y: 240 },
    { code: 'NC', name: 'North Carolina', x: 790, y: 400 },
    { code: 'ND', name: 'North Dakota', x: 420, y: 200 },
    { code: 'OH', name: 'Ohio', x: 720, y: 310 },
    { code: 'OK', name: 'Oklahoma', x: 490, y: 410 },
    { code: 'OR', name: 'Oregon', x: 170, y: 230 },
    { code: 'PA', name: 'Pennsylvania', x: 800, y: 290 },
    { code: 'RI', name: 'Rhode Island', x: 890, y: 240 },
    { code: 'SC', name: 'South Carolina', x: 770, y: 430 },
    { code: 'SD', name: 'South Dakota', x: 430, y: 250 },
    { code: 'TN', name: 'Tennessee', x: 680, y: 400 },
    { code: 'TX', name: 'Texas', x: 450, y: 480 },
    { code: 'UT', name: 'Utah', x: 280, y: 310 },
    { code: 'VT', name: 'Vermont', x: 860, y: 210 },
    { code: 'VA', name: 'Virginia', x: 790, y: 360 },
    { code: 'WA', name: 'Washington', x: 200, y: 170 },
    { code: 'WV', name: 'West Virginia', x: 760, y: 340 },
    { code: 'WI', name: 'Wisconsin', x: 600, y: 250 },
    { code: 'WY', name: 'Wyoming', x: 330, y: 260 },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-gray-900 to-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <MapPin size={32} />
            <h1 className="text-4xl md:text-5xl">Service Area</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl">
            JLM Premier provides coverage across the Midwest region (MN, IA, WI, MO, IL, IN, MI, OH), Tennessee, Kentucky, and Florida with competitive pricing and fast turnaround times.
          </p>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Map */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Coverage Map</CardTitle>
                  <CardDescription>
                    Hover over any state to see details. We currently serve the Midwest region and Florida.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative w-full" style={{ paddingBottom: '60%' }}>
                    <svg 
                      viewBox="0 0 1000 600" 
                      className="absolute top-0 left-0 w-full h-full"
                      style={{ maxWidth: '100%' }}
                    >
                      {stateData.map((state) => (
                        <g key={state.code}>
                          <circle
                            cx={state.x}
                            cy={state.y}
                            r="18"
                            fill={hoveredState === state.code ? getStateHoverColor(state.code) : getStateColor(state.code)}
                            stroke="#fff"
                            strokeWidth="2"
                            onMouseEnter={() => setHoveredState(state.code)}
                            onMouseLeave={() => setHoveredState(null)}
                            className="cursor-pointer transition-all duration-200"
                            style={{
                              filter: hoveredState === state.code ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' : 'none',
                              transform: hoveredState === state.code ? 'scale(1.1)' : 'scale(1)',
                              transformOrigin: `${state.x}px ${state.y}px`,
                            }}
                          />
                          <text
                            x={state.x}
                            y={state.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="#fff"
                            fontSize="11"
                            fontWeight="600"
                            pointerEvents="none"
                            style={{
                              userSelect: 'none',
                            }}
                          >
                            {state.code}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                  
                  {/* Legend */}
                  <div className="mt-6 flex flex-wrap gap-4 justify-center">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-green-500"></div>
                      <span className="text-sm text-muted-foreground">Available</span>
                    </div>
                  </div>

                  {hoveredState && (
                    <div className="mt-4 p-4 bg-accent/10 rounded-lg border border-accent/20">
                      <p className="font-semibold text-foreground">
                        {stateData.find(s => s.code === hoveredState)?.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Full service coverage available
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Coverage Details */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" />
                    Midwest & Florida Coverage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">11 States Served</h4>
                    <p className="text-sm text-muted-foreground">
                      We provide services across the Midwest region (MN, IA, WI, MO, IL, IN, MI, OH), Tennessee, Kentucky, and Florida.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Competitive Pricing</h4>
                    <p className="text-sm text-muted-foreground">
                      Pricing varies by state based on market conditions, complexity, and local requirements.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Fast Turnaround</h4>
                    <p className="text-sm text-muted-foreground">
                      Most property reports delivered within 24-48 hours. Transaction coordination timelines vary by complexity.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">Request State-Specific Pricing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-900 mb-4">
                    Pricing varies by state. Contact us for a detailed quote specific to your needs.
                  </p>
                  <a 
                    href="/request-quote" 
                    className="inline-block bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Request Pricing
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* State List Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-8 text-center text-foreground">States We Serve</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {stateData
              .filter(state => stateTiers.tier1.includes(state.code))
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((state) => (
              <div 
                key={state.code}
                className="flex items-center gap-2 p-3 bg-white rounded-lg border hover:border-accent transition-colors"
              >
                <div 
                  className="w-3 h-3 rounded-full flex-shrink-0 bg-green-500"
                ></div>
                <span className="text-sm font-medium text-foreground">{state.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}