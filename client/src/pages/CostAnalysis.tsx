import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingDown, BarChart3, DollarSign, Download, ArrowLeft, Loader2, Printer } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { useCatalogue } from "@/contexts/CatalogueContext";

/**
 * Design Philosophy: Luxury Hospitality Elegance
 * - Professional data visualization with warm gold palette
 * - Clear, readable tables with proper hierarchy
 * - Emphasis on cost transparency and efficiency
 * - Now fully dynamic from CatalogueContext
 */

export default function CostAnalysis() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [, navigate] = useLocation();
  const { config, calculateProgramCost, calculateProductCostPerWash, getTotalCapacity } = useCatalogue();

  const clientLabel = config.clientName || "Your Hotel";

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      const { generateFullCataloguePDF } = await import("@/lib/generate-pdf");
      generateFullCataloguePDF(config, calculateProgramCost, calculateProductCostPerWash);
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Build cost data for each machine type
  const machineTypes = Array.from(new Set(config.machines.map((m) => m.capacityKg))).sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <section className="py-16 px-4 bg-secondary/30 border-b border-border print:py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/")}
                className="p-2 rounded-full hover:bg-secondary transition-colors print:hidden"
                aria-label="Back to catalogue"
              >
                <ArrowLeft className="w-5 h-5 text-foreground/60" />
              </button>
              <BarChart3 className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-3xl md:text-4xl font-light text-primary">Laundry Costing Analysis</h1>
                <p className="text-sm text-foreground/60 mt-1">For {clientLabel} — Excluding VAT</p>
              </div>
            </div>
            <div className="flex gap-2 print:hidden">
              <Button variant="outline" size="sm" onClick={handlePrint} className="gap-1">
                <Printer className="w-4 h-4" /> Print
              </Button>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1"
                onClick={handleDownloadPDF}
                disabled={isGenerating}
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                {isGenerating ? "Generating..." : "Download PDF"}
              </Button>
            </div>
          </div>
          <p className="text-foreground/80 max-w-2xl print:hidden">
            Detailed cost breakdown for chemical usage across your laundry operations.
          </p>
        </div>
      </section>

      {/* MACHINE SETUP SUMMARY */}
      <section className="py-12 px-4 bg-background print:py-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-primary print:text-2xl print:mb-4">Your Machine Setup</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {config.machines.map((machine) => (
              <Card key={machine.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{machine.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-semibold text-primary mb-2">{machine.capacityKg} kg</p>
                  <p className="text-foreground/80">Capacity per load</p>
                  <p className="text-sm text-foreground/60 mt-4">
                    Quantity: {machine.quantity} machine{machine.quantity > 1 ? "s" : ""} &middot; {machine.washesPerDay} washes/day
                  </p>
                </CardContent>
              </Card>
            ))}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Total Capacity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold text-primary mb-2">{getTotalCapacity()} kg</p>
                <p className="text-foreground/80">Combined per cycle</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* PRODUCT COSTING TABLES — one tab per machine capacity */}
      <section className="py-12 px-4 bg-secondary/30 print:py-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-primary print:text-2xl print:mb-4">Chemical Cost per Wash</h2>

          <Tabs defaultValue={String(machineTypes[0] || 65)} className="w-full">
            <TabsList className="grid w-full mb-8 print:hidden" style={{ gridTemplateColumns: `repeat(${machineTypes.length}, 1fr)` }}>
              {machineTypes.map((cap) => (
                <TabsTrigger key={cap} value={String(cap)}>{cap} kg Machine</TabsTrigger>
              ))}
            </TabsList>

            {machineTypes.map((cap) => {
              const productRows = config.products.map((product) => {
                const volumePerWash = Math.round(product.defaultDosage * cap);
                const costPerWash = calculateProductCostPerWash(product.id, product.defaultDosage, cap);
                return { ...product, volumePerWash, costPerWash };
              });
              const totalCost = productRows.reduce((s, p) => s + p.costPerWash, 0);

              return (
                <TabsContent key={cap} value={String(cap)}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Product Costs — {cap} kg Machine</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b-2 border-border">
                              <th className="text-left py-3 px-4 font-semibold">Product</th>
                              <th className="text-right py-3 px-4 font-semibold">Dosage</th>
                              <th className="text-right py-3 px-4 font-semibold">Volume/Wash</th>
                              <th className="text-right py-3 px-4 font-semibold">Price/L</th>
                              <th className="text-right py-3 px-4 font-semibold">Cost/Wash</th>
                            </tr>
                          </thead>
                          <tbody>
                            {productRows.map((product) => (
                              <tr key={product.id} className="border-b border-border hover:bg-secondary/50">
                                <td className="py-3 px-4">
                                  <p className="font-semibold text-primary">{product.id}</p>
                                  <p className="text-foreground/70">{product.name}</p>
                                </td>
                                <td className="text-right py-3 px-4">{product.defaultDosage} ml/kg</td>
                                <td className="text-right py-3 px-4">{product.volumePerWash} ml</td>
                                <td className="text-right py-3 px-4">Rs {product.pricePerLiter.toLocaleString()}</td>
                                <td className="text-right py-3 px-4 font-semibold text-primary">
                                  Rs {product.costPerWash.toFixed(2)}
                                </td>
                              </tr>
                            ))}
                            <tr className="bg-primary/10 border-t-2 border-primary">
                              <td colSpan={4} className="py-3 px-4 font-semibold">
                                Total Cost per Wash ({cap} kg)
                              </td>
                              <td className="text-right py-3 px-4 font-bold text-primary text-lg">
                                Rs {totalCost.toFixed(2)}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>

      {/* WASH PROGRAM COSTS — with Cost/kg for all machine sizes */}
      <section className="py-12 px-4 bg-background print:py-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-primary print:text-2xl print:mb-4">Cost per Wash by Program</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-border bg-secondary/50">
                  <th className="text-left py-3 px-4 font-semibold">Wash Program</th>
                  {machineTypes.map((cap) => (
                    <th key={`h-${cap}`} className="text-right py-3 px-4 font-semibold">{cap} kg Machine</th>
                  ))}
                  {machineTypes.map((cap) => (
                    <th key={`hk-${cap}`} className="text-right py-3 px-4 font-semibold">Cost/kg ({cap}kg)</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {config.washPrograms.map((program) => (
                  <tr key={program.id} className="border-b border-border hover:bg-secondary/30">
                    <td className="py-3 px-4 font-semibold">{program.name}</td>
                    {machineTypes.map((cap) => {
                      const cost = calculateProgramCost(program, cap);
                      return (
                        <td key={`c-${cap}`} className="text-right py-3 px-4 text-primary font-semibold">
                          Rs {cost.toFixed(2)}
                        </td>
                      );
                    })}
                    {machineTypes.map((cap) => {
                      const cost = calculateProgramCost(program, cap);
                      const costPerKg = cost / cap;
                      return (
                        <td key={`k-${cap}`} className="text-right py-3 px-4 text-foreground/70">
                          Rs {costPerKg.toFixed(2)}/kg
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FINANCIAL PROJECTIONS */}
      <section className="py-12 px-4 bg-primary text-primary-foreground print:py-6 print:bg-secondary print:text-foreground">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <DollarSign className="w-8 h-8" />
            <h2 className="text-3xl font-light">Financial Projections</h2>
          </div>

          {(() => {
            // Calculate projections dynamically
            const machineProjections = config.machines.map((machine) => {
              const totalProductCost = config.products.reduce((sum, product) => {
                return sum + calculateProductCostPerWash(product.id, product.defaultDosage, machine.capacityKg);
              }, 0);
              const monthlyWashes = machine.washesPerDay * config.workingDaysPerMonth * machine.quantity;
              const monthlyCost = totalProductCost * monthlyWashes;
              return { machine, monthlyWashes, monthlyCost };
            });
            const totalMonthlyCost = machineProjections.reduce((s, p) => s + p.monthlyCost, 0);
            const annualCost = totalMonthlyCost * 12;

            return (
              <>
                <div className="grid md:grid-cols-4 gap-6">
                  {machineProjections.map((proj) => (
                    <Card key={proj.machine.id} className="bg-primary-foreground/10 border-primary-foreground/20 print:bg-secondary/50 print:border-border">
                      <CardHeader>
                        <CardTitle className="text-sm opacity-80">
                          Monthly — {proj.machine.name} ({proj.machine.capacityKg}kg &times; {proj.machine.quantity})
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-semibold mb-1">Rs {Math.round(proj.monthlyCost).toLocaleString()}</p>
                        <p className="text-sm opacity-70">{proj.monthlyWashes} washes/month</p>
                      </CardContent>
                    </Card>
                  ))}
                  <Card className="bg-primary-foreground/10 border-primary-foreground/20 print:bg-secondary/50 print:border-border">
                    <CardHeader>
                      <CardTitle className="text-sm opacity-80">Total Monthly Cost</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-semibold mb-1">Rs {Math.round(totalMonthlyCost).toLocaleString()}</p>
                      <p className="text-sm opacity-70">All machines</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-primary-foreground/10 border-primary-foreground/20 print:bg-secondary/50 print:border-border">
                    <CardHeader>
                      <CardTitle className="text-sm opacity-80">Annual Cost</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-semibold mb-1">Rs {Math.round(annualCost).toLocaleString()}</p>
                      <p className="text-sm opacity-70">12 months projection</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-8 p-6 bg-primary-foreground/10 rounded-lg border border-primary-foreground/20 print:bg-secondary/30 print:border-border">
                  <div className="flex items-start gap-3">
                    <TrendingDown className="w-6 h-6 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Cost Optimization Benefits</h3>
                      <p className="text-sm opacity-90">
                        With Archemics' automated dosing system, you benefit from precise chemical dispensing that eliminates
                        waste and over-dosing. The system calibration ensures optimal chemical usage per load type, reducing
                        your annual chemical costs by up to 20% compared to manual dosing methods.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* NOTES */}
      <section className="py-12 px-4 bg-secondary/30 print:py-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-primary print:text-2xl print:mb-4">Important Notes</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Dosage Basis</CardTitle>
              </CardHeader>
              <CardContent className="text-foreground/80">
                <p className="mb-3">
                  All costs are calculated based on dosage values configured in the setup. Actual dosages may vary based on:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Water hardness and quality</li>
                  <li>Soil level of linens</li>
                  <li>Machine type and efficiency</li>
                  <li>Wash cycle temperature</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Price Assumptions</CardTitle>
              </CardHeader>
              <CardContent className="text-foreground/80">
                <p className="mb-3">
                  Prices shown exclude VAT. Monthly projections assume:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {config.machines.map((m) => (
                    <li key={m.id}>{m.washesPerDay} washes/day per {m.capacityKg}kg machine</li>
                  ))}
                  <li>{config.workingDaysPerMonth} working days per month</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-4 bg-foreground/5 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 text-foreground/60 text-sm">
          <img src="/manus-storage/archemics-logo_0c2475d4.png" alt="Archemics" className="h-14 w-auto opacity-70" />
          <p>&copy; {new Date().getFullYear()} Archemics Ltd. All rights reserved. Prices exclude VAT.</p>
          <p>For detailed cost analysis and custom projections, contact {config.contactName || "Archemics"}</p>
        </div>
      </footer>
    </div>
  );
}
