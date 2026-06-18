import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  useCatalogue,
  DEFAULT_PRODUCTS,
  DEFAULT_MACHINES,
  DEFAULT_WASH_PROGRAMS,
  type Machine,
  type WashProgram,
  type ProgramProduct,
} from "@/contexts/CatalogueContext";
import {
  Building2,
  Plus,
  Trash2,
  Settings2,
  ChevronRight,
  RotateCcw,
  Save,
  Cog,
  Droplet,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Design: Luxury Hospitality Elegance — Setup/Configuration
 * - Clean form layout with warm gold accents
 * - Step-by-step sections for client, machines, products, programs
 * - All editable, persisted to localStorage via context
 */

export default function Setup() {
  const { config, updateConfig, resetConfig } = useCatalogue();
  const [, navigate] = useLocation();

  // Local form state
  const [clientName, setClientName] = useState(config.clientName);
  const [contactName, setContactName] = useState(config.contactName);
  const [contactPhone, setContactPhone] = useState(config.contactPhone);
  const [contactEmail, setContactEmail] = useState(config.contactEmail);
  const [workingDays, setWorkingDays] = useState(config.workingDaysPerMonth);
  const [machines, setMachines] = useState<Machine[]>(config.machines);
  const [products, setProducts] = useState(config.products);
  const [washPrograms, setWashPrograms] = useState<WashProgram[]>(config.washPrograms);
  const [saved, setSaved] = useState(false);

  // Sync from context when config changes externally
  useEffect(() => {
    setClientName(config.clientName);
    setContactName(config.contactName);
    setContactPhone(config.contactPhone);
    setContactEmail(config.contactEmail);
    setWorkingDays(config.workingDaysPerMonth);
    setMachines(config.machines);
    setProducts(config.products);
    setWashPrograms(config.washPrograms);
  }, [config]);

  const handleSave = () => {
    updateConfig({
      clientName,
      contactName,
      contactPhone,
      contactEmail,
      workingDaysPerMonth: workingDays,
      machines,
      products,
      washPrograms,
      isConfigured: true,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSaveAndView = () => {
    handleSave();
    setTimeout(() => navigate("/"), 200);
  };

  const handleReset = () => {
    resetConfig();
    setClientName("");
    setMachines(DEFAULT_MACHINES);
    setProducts(DEFAULT_PRODUCTS);
    setWashPrograms(DEFAULT_WASH_PROGRAMS);
  };

  // ─── Machine helpers ───
  const addMachine = () => {
    setMachines([
      ...machines,
      {
        id: `m${Date.now()}`,
        name: `Machine ${machines.length + 1}`,
        capacityKg: 20,
        quantity: 1,
        washesPerDay: 10,
      },
    ]);
  };

  const updateMachine = (idx: number, field: keyof Machine, value: string | number) => {
    const updated = [...machines];
    updated[idx] = { ...updated[idx], [field]: value };
    setMachines(updated);
  };

  const removeMachine = (idx: number) => {
    setMachines(machines.filter((_, i) => i !== idx));
  };

  // ─── Product helpers ───
  const updateProduct = (idx: number, field: string, value: string | number) => {
    const updated = [...products];
    updated[idx] = { ...updated[idx], [field]: value };
    setProducts(updated);
  };

  // ─── Wash Program helpers ───
  const addWashProgram = () => {
    setWashPrograms([
      ...washPrograms,
      {
        id: `wp${Date.now()}`,
        name: "New Program",
        description: "",
        products: [],
      },
    ]);
  };

  const updateWashProgram = (idx: number, field: keyof WashProgram, value: unknown) => {
    const updated = [...washPrograms];
    updated[idx] = { ...updated[idx], [field]: value };
    setWashPrograms(updated);
  };

  const removeWashProgram = (idx: number) => {
    setWashPrograms(washPrograms.filter((_, i) => i !== idx));
  };

  const addProductToProgram = (progIdx: number) => {
    const prog = washPrograms[progIdx];
    // Find first product not already in program
    const usedIds = prog.products.map((p) => p.productId);
    const available = products.find((p) => !usedIds.includes(p.id));
    if (!available) return;
    const updated = [...washPrograms];
    updated[progIdx] = {
      ...prog,
      products: [...prog.products, { productId: available.id, dosageMlPerKg: available.defaultDosage }],
    };
    setWashPrograms(updated);
  };

  const removeProductFromProgram = (progIdx: number, prodIdx: number) => {
    const updated = [...washPrograms];
    updated[progIdx] = {
      ...updated[progIdx],
      products: updated[progIdx].products.filter((_, i) => i !== prodIdx),
    };
    setWashPrograms(updated);
  };

  const updateProgramProduct = (progIdx: number, prodIdx: number, field: keyof ProgramProduct, value: string | number) => {
    const updated = [...washPrograms];
    const prods = [...updated[progIdx].products];
    prods[prodIdx] = { ...prods[prodIdx], [field]: value };
    updated[progIdx] = { ...updated[progIdx], products: prods };
    setWashPrograms(updated);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <section className="py-12 px-4 bg-secondary/30 border-b border-border">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Settings2 className="w-8 h-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-light text-primary">Client Configuration</h1>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button variant="outline" size="sm" onClick={handleReset} className="gap-1">
                <RotateCcw className="w-3 h-3" /> Reset
              </Button>
              <Button size="sm" onClick={handleSave} className="bg-primary text-primary-foreground gap-1">
                <Save className="w-3 h-3" /> {saved ? "Saved!" : "Save"}
              </Button>
              <Button size="sm" onClick={handleSaveAndView} className="bg-primary text-primary-foreground gap-1">
                <ChevronRight className="w-3 h-3" /> Save & View Catalogue
              </Button>
            </div>
          </div>
          <p className="text-foreground/80">
            Configure the client details, machines, product pricing, and wash programs. All changes are saved and reflected in the catalogue and cost analysis.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* ─── 1. CLIENT INFO ─── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Building2 className="w-5 h-5" /> Client Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground/70 mb-1 block">Client / Hotel Name *</label>
                <Input
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. The Oberoi"
                  className="text-base"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground/70 mb-1 block">Contact Name</label>
                <Input value={contactName} onChange={(e) => setContactName(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground/70 mb-1 block">Phone</label>
                <Input value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground/70 mb-1 block">Email</label>
                <Input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground/70 mb-1 block">Working Days / Month</label>
                <Input
                  type="number"
                  value={workingDays}
                  onChange={(e) => setWorkingDays(Number(e.target.value))}
                  min={1}
                  max={31}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ─── 2. MACHINES ─── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Cog className="w-5 h-5" /> Machines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {machines.map((machine, idx) => (
                <div key={machine.id} className="grid grid-cols-[1fr_100px_80px_100px_40px] gap-3 items-end">
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Name</label>
                    <Input
                      value={machine.name}
                      onChange={(e) => updateMachine(idx, "name", e.target.value)}
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Capacity (kg)</label>
                    <Input
                      type="number"
                      value={machine.capacityKg}
                      onChange={(e) => updateMachine(idx, "capacityKg", Number(e.target.value))}
                      className="text-sm"
                      min={1}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Qty</label>
                    <Input
                      type="number"
                      value={machine.quantity}
                      onChange={(e) => updateMachine(idx, "quantity", Number(e.target.value))}
                      className="text-sm"
                      min={1}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Washes/Day</label>
                    <Input
                      type="number"
                      value={machine.washesPerDay}
                      onChange={(e) => updateMachine(idx, "washesPerDay", Number(e.target.value))}
                      className="text-sm"
                      min={1}
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive/80"
                    onClick={() => removeMachine(idx)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addMachine} className="gap-1 mt-2">
                <Plus className="w-3 h-3" /> Add Machine
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ─── 3. PRODUCTS (Price & Dosage) ─── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Droplet className="w-5 h-5" /> Products — Pricing & Default Dosage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left py-2 px-2 font-semibold">ID</th>
                    <th className="text-left py-2 px-2 font-semibold">Name</th>
                    <th className="text-right py-2 px-2 font-semibold">Price/L (Rs)</th>
                    <th className="text-right py-2 px-2 font-semibold">Default Dosage (ml/kg)</th>
                    <th className="text-left py-2 px-2 font-semibold">Range</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, idx) => (
                    <tr key={product.id} className="border-b border-border">
                      <td className="py-2 px-2 font-semibold text-primary">{product.id}</td>
                      <td className="py-2 px-2">
                        <Input
                          value={product.name}
                          onChange={(e) => updateProduct(idx, "name", e.target.value)}
                          className="text-sm h-8"
                        />
                      </td>
                      <td className="py-2 px-2">
                        <Input
                          type="number"
                          value={product.pricePerLiter}
                          onChange={(e) => updateProduct(idx, "pricePerLiter", Number(e.target.value))}
                          className="text-sm h-8 text-right w-24 ml-auto"
                          min={0}
                        />
                      </td>
                      <td className="py-2 px-2">
                        <Input
                          type="number"
                          value={product.defaultDosage}
                          onChange={(e) => updateProduct(idx, "defaultDosage", Number(e.target.value))}
                          className="text-sm h-8 text-right w-24 ml-auto"
                          min={0}
                          step={0.1}
                        />
                      </td>
                      <td className="py-2 px-2 text-foreground/60 text-xs">{product.dosageRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* ─── 4. WASH PROGRAMS ─── */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Settings2 className="w-5 h-5" /> Wash Programs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {washPrograms.map((program, progIdx) => (
                <div key={program.id} className="border border-border rounded-lg p-4 bg-secondary/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex-1">
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">Program Name</label>
                      <Input
                        value={program.name}
                        onChange={(e) => updateWashProgram(progIdx, "name", e.target.value)}
                        className="text-sm h-8 font-semibold"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">Description</label>
                      <Input
                        value={program.description}
                        onChange={(e) => updateWashProgram(progIdx, "description", e.target.value)}
                        className="text-sm h-8"
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive/80 mt-4"
                      onClick={() => removeWashProgram(progIdx)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Products in this program */}
                  <div className="ml-2 space-y-2">
                    <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">Products & Dosage</p>
                    {program.products.map((pp, prodIdx) => {
                      const productInfo = products.find((p) => p.id === pp.productId);
                      return (
                        <div key={`${program.id}-${prodIdx}`} className="flex items-center gap-2">
                          <select
                            value={pp.productId}
                            onChange={(e) => updateProgramProduct(progIdx, prodIdx, "productId", e.target.value)}
                            className="text-sm h-8 border border-border rounded px-2 bg-background text-foreground"
                          >
                            {products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.id} — {p.name}
                              </option>
                            ))}
                          </select>
                          <div className="flex items-center gap-1">
                            <Input
                              type="number"
                              value={pp.dosageMlPerKg}
                              onChange={(e) =>
                                updateProgramProduct(progIdx, prodIdx, "dosageMlPerKg", Number(e.target.value))
                              }
                              className="text-sm h-8 w-20 text-right"
                              min={0}
                              step={0.1}
                            />
                            <span className="text-xs text-foreground/60 whitespace-nowrap">ml/kg</span>
                          </div>
                          {productInfo && (
                            <span className="text-xs text-foreground/40 whitespace-nowrap">
                              ({productInfo.dosageRange})
                            </span>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-foreground/40 hover:text-destructive"
                            onClick={() => removeProductFromProgram(progIdx, prodIdx)}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      );
                    })}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addProductToProgram(progIdx)}
                      className="gap-1 text-xs h-7 mt-1"
                      disabled={program.products.length >= products.length}
                    >
                      <Plus className="w-3 h-3" /> Add Product
                    </Button>
                  </div>
                </div>
              ))}

              <Button variant="outline" size="sm" onClick={addWashProgram} className="gap-1">
                <Plus className="w-3 h-3" /> Add Wash Program
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ─── ACTIONS ─── */}
        <div className="flex justify-between items-center py-6 border-t border-border">
          <Button variant="outline" onClick={handleReset} className="gap-1">
            <RotateCcw className="w-4 h-4" /> Reset to Defaults
          </Button>
          <div className="flex gap-3">
            <Button onClick={handleSave} className="bg-primary text-primary-foreground gap-1">
              <Save className="w-4 h-4" /> {saved ? "Saved!" : "Save Configuration"}
            </Button>
            <Button onClick={handleSaveAndView} className="bg-primary text-primary-foreground gap-1">
              <ChevronRight className="w-4 h-4" /> Save & View Catalogue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
