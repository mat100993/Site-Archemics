import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, Droplet, Zap, Leaf, Shield, Wrench, TrendingDown, FileText, BarChart3, Settings2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { useCatalogue, type ProductConfig, type WashProgram } from "@/contexts/CatalogueContext";

/**
 * Design Philosophy: Luxury Hospitality Elegance
 * - Warm gold/beige palette (OKLCH 70° hue for warmth)
 * - Generous whitespace and refined typography
 * - Premium imagery with soft lighting
 * - Subtle depth through shadows and layering
 * - Professional, confident tone for 5-star clientele
 * - Now fully dynamic from CatalogueContext
 */

export default function Home() {
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);
  const [, navigate] = useLocation();
  const { config } = useCatalogue();

  const clientLabel = config.clientName || "Your Hotel";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* TOP NAV BAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
              <img src="/manus-storage/archemics-logo_0c2475d4.png" alt="Archemics" className="h-8 w-auto" />
            </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate("/setup")} className="gap-1 text-foreground/70">
              <Settings2 className="w-4 h-4" /> Setup
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/cost-analysis")} className="gap-1 text-foreground/70">
              <BarChart3 className="w-4 h-4" /> Cost Analysis
            </Button>
          </div>
        </div>
      </nav>

      {/* COVER PAGE */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663549550094/aWuUYn2VSUaEAZhh8hL57e/hero-laundry-SwdbRjP97QDLBTf4GutUNr.webp')`,
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-2xl">
          <div className="mb-8">
            <img src="/manus-storage/archemics-logo_0c2475d4.png" alt="Archemics" className="h-20 w-auto mx-auto mb-6 drop-shadow-lg brightness-0 invert" />
            <h1 className="text-6xl font-light tracking-wider mb-2">Laundry Solution</h1>
            <h2 className="text-5xl font-light">Proposal</h2>
          </div>
          <p className="text-xl font-light mb-8 opacity-90">For {clientLabel}</p>
          <p className="text-lg font-light opacity-80 mb-12">
            Premium Chemical Solutions & Automated Dosing Systems
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Solutions
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate("/cost-analysis")}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              View Cost Analysis
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </section>

      {/* ABOUT ARCHEMICS */}
      <section id="about" className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-light mb-6 text-primary">About Archemics Ltd</h2>
              <p className="text-lg leading-relaxed mb-4 text-foreground/90">
                Archemics Ltd is a trusted partner for luxury hospitality establishments, specializing in premium laundry chemical solutions and automated dosing systems. With decades of expertise, we combine innovation, reliability, and sustainability to deliver exceptional results.
              </p>
              <p className="text-lg leading-relaxed mb-6 text-foreground/90">
                Our commitment extends beyond superior cleaning performance. We focus on cost optimization, environmental responsibility, and textile longevity—ensuring your linens remain pristine while reducing operational expenses and environmental impact.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <Leaf className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold mb-1">Sustainability</h3>
                  <p className="text-sm text-foreground/80">Reduced water & energy consumption</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <Shield className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold mb-1">Quality</h3>
                  <p className="text-sm text-foreground/80">ISO certified manufacturing</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <TrendingDown className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold mb-1">Cost Optimization</h3>
                  <p className="text-sm text-foreground/80">Precision dosing & efficiency</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <Wrench className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold mb-1">Innovation</h3>
                  <p className="text-sm text-foreground/80">Advanced formulations</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/manus-storage/designer-laundry_561df1b0.png"
                alt="Premium laundry chemicals"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DOSING SYSTEM */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://www.hydrosystemsco.com/content/dam/psg/hydro/dynamic_media/pdp_hero_images/EvoClean-Americas-TE-4-Product-Diagram-200x200.png.thumb.1280.1280.png"
                alt="Automated dosing system"
                className="rounded-lg shadow-xl"
              />
            </div>

            <div>
              <h2 className="text-4xl font-light mb-6 text-primary">Free on Loan</h2>
              <h3 className="text-2xl font-light mb-6 text-foreground/80">Automated Dosing Pump System</h3>
              <p className="text-lg leading-relaxed mb-8 text-foreground/90">
                Archemics provides a state-of-the-art automated dosing pump system completely free of charge while you use Archemics chemicals. This premium system ensures precise chemical dosing, optimized consumption, and reduced waste.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Supply, Installation & Setup</h4>
                    <p className="text-foreground/80">Complete system installation with professional calibration</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Wrench className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Monthly Preventive Maintenance</h4>
                    <p className="text-foreground/80">Regular technical visits to ensure optimal performance</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Staff Training & Support</h4>
                    <p className="text-foreground/80">Comprehensive training and emergency support available 24/7</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <FileText className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Consumption Monitoring</h4>
                    <p className="text-foreground/80">Real-time tracking and optimization for cost per wash</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT RANGE — dynamic from context */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light mb-4 text-primary text-center">Laundry Chemical Range</h2>
          <p className="text-lg text-foreground/80 text-center mb-12 max-w-2xl mx-auto">
            Comprehensive range of premium chemicals designed for every laundry requirement
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.products.map((product: ProductConfig) => (
              <Card
                key={product.id}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() =>
                  setExpandedProduct(expandedProduct === product.id ? null : product.id)
                }
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-primary">{product.id}</h3>
                      <p className="text-foreground/80 font-light">{product.name}</p>
                    </div>
                    <Droplet className="w-6 h-6 text-primary/60" />
                  </div>

                  <p className="text-sm text-foreground/70 mb-4">{product.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Usage:</span>
                      <span className="font-semibold">{product.usage}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Price (Rs/L):</span>
                      <span className="font-semibold text-primary">{product.pricePerLiter.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Dosage Range:</span>
                      <span className="font-semibold">{product.dosageRange}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Certifications:</span>
                      <span className="font-semibold">{product.certifications.join(", ")}</span>
                    </div>
                  </div>

                  {expandedProduct === product.id && (
                    <div className="pt-4 border-t border-border">
                      <h4 className="font-semibold mb-2 text-sm">Technical Details</h4>
                      <div className="text-sm space-y-2 text-foreground/80">
                        <p><strong>Dosage:</strong> {product.technical.dosage}</p>
                        <p><strong>Benefits:</strong></p>
                        <ul className="list-disc list-inside space-y-1 ml-2">
                          {product.technical.benefits.slice(0, 4).map((benefit, i) => (
                            <li key={i}>{benefit}</li>
                          ))}
                        </ul>
                        <p><strong>Fabric:</strong> {product.technical.fabric_compatibility}</p>
                        <p><strong>Sustainability:</strong> {product.technical.sustainability}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WASH PROGRAMS — dynamic from context */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light mb-4 text-primary text-center">Customized Wash Programs</h2>
          <p className="text-lg text-foreground/80 text-center mb-12 max-w-2xl mx-auto">
            Tailored washing cycles for each linen category to ensure optimal cleaning, reduced chemical consumption, and extended textile life
          </p>

          {config.washPrograms.length > 0 && (
            <Tabs defaultValue={config.washPrograms[0].id} className="w-full">
              <TabsList className="flex flex-wrap gap-1 mb-8 h-auto bg-transparent justify-start">
                {config.washPrograms.map((program: WashProgram) => (
                  <TabsTrigger key={program.id} value={program.id} className="text-xs sm:text-sm">
                    {program.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {config.washPrograms.map((program: WashProgram) => (
                <TabsContent key={program.id} value={program.id}>
                  <Card>
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-light mb-4 text-primary">
                        {program.name}
                      </h3>
                      <p className="text-foreground/80 mb-6">{program.description}</p>

                      <div className="bg-secondary/50 p-6 rounded-lg">
                        <h4 className="font-semibold mb-4">Products Used</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {program.products.map((pp) => {
                            const product = config.products.find((p: ProductConfig) => p.id === pp.productId);
                            return (
                              <div key={pp.productId} className="bg-background p-4 rounded text-center">
                                <p className="font-semibold text-primary">{pp.productId}</p>
                                <p className="text-sm text-foreground/70">{product?.name}</p>
                                <p className="text-xs text-foreground/50 mt-1">{pp.dosageMlPerKg} ml/kg</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                        <p className="text-sm text-foreground/80">
                          <strong>Benefits:</strong> This program optimizes cleaning performance while minimizing
                          chemical usage and protecting textile integrity through precision dosing and temperature
                          control.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
      </section>

      {/* TECHNICAL SUPPORT */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-light mb-6 text-primary">Maintenance & Technical Support</h2>
              <p className="text-lg leading-relaxed mb-8 text-foreground/90">
                Our commitment to your success extends beyond product delivery. We provide comprehensive technical
                support and preventive maintenance to ensure your laundry operations run smoothly and efficiently.
              </p>

              <div className="space-y-4">
                <div className="p-4 border-l-4 border-primary bg-secondary/30 rounded">
                  <h3 className="font-semibold mb-2">Monthly Technical Visits</h3>
                  <p className="text-foreground/80">
                    Verification of pump dosing channels and washing program adjustments
                  </p>
                </div>
                <div className="p-4 border-l-4 border-primary bg-secondary/30 rounded">
                  <h3 className="font-semibold mb-2">Continuous Staff Coaching</h3>
                  <p className="text-foreground/80">
                    Ongoing training to optimize system usage and maintain best practices
                  </p>
                </div>
                <div className="p-4 border-l-4 border-primary bg-secondary/30 rounded">
                  <h3 className="font-semibold mb-2">Troubleshooting & Rapid Intervention</h3>
                  <p className="text-foreground/80">
                    24/7 emergency support for any technical issues or concerns
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663549550094/aWuUYn2VSUaEAZhh8hL57e/washing-machine-bnWSpNasFNCW5cmGh4QsUL.webp"
                alt="Professional washing machines"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light mb-6">Ready to Transform Your Laundry Operations?</h2>
          <p className="text-lg leading-relaxed mb-8 opacity-95">
            Archemics Ltd is confident in delivering superior cleaning performance, optimized costs, and sustainability
            excellence. Let's partner to elevate your laundry solution to the highest standards of luxury hospitality.
          </p>

          <div className="bg-primary-foreground/10 p-8 rounded-lg mb-8 inline-block">
            <p className="text-lg font-light mb-4">Contact {config.contactName || "Archemics"}</p>
            <div className="space-y-2">
              {config.contactPhone && <p><strong>Phone:</strong> {config.contactPhone}</p>}
              {config.contactEmail && <p><strong>Email:</strong> {config.contactEmail}</p>}
            </div>
          </div>

          <div className="flex gap-4 flex-wrap justify-center">
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => navigate("/cost-analysis")}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Cost Analysis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => navigate("/setup")}
            >
              <Settings2 className="w-4 h-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-4 bg-foreground/5 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 text-foreground/60 text-sm">
          <img src="/manus-storage/archemics-logo_0c2475d4.png" alt="Archemics" className="h-14 w-auto opacity-70" />
          <p>&copy; {new Date().getFullYear()} Archemics Ltd. All rights reserved.</p>
          <p>
            Premium Laundry Solutions for Luxury Hospitality | ISO 9001, ISO 45001, ISO 14001 Certified
          </p>
        </div>
      </footer>
    </div>
  );
}
