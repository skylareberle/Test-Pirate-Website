import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Anchor, 
  Skull, 
  Coins, 
  Map as MapIcon, 
  Users, 
  Ship, 
  Compass, 
  Sword, 
  ChevronRight,
  Menu,
  X,
  Plus,
  TrendingUp,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// --- Mock Data ---
const TREASURES = [
  { id: 1, name: "Golden Chalice", value: 500, location: "Tortuga", status: "Secured" },
  { id: 2, name: "Emerald Necklace", value: 1200, location: "Isla de Muerta", status: "Buried" },
  { id: 3, name: "Cursed Aztec Gold", value: 0, location: "Unknown", status: "Cursed" },
  { id: 4, name: "Spanish Galleon Loot", value: 8500, location: "Port Royal", status: "In Transit" },
];

const CREW = [
  { id: 1, name: "One-Eye Jack", role: "First Mate", loyalty: 95, health: 80 },
  { id: 2, name: "Scurvy Sam", role: "Gunner", loyalty: 40, health: 65 },
  { id: 3, name: "Anne Bonny", role: "Navigator", loyalty: 100, health: 90 },
  { id: 4, name: "Peg-Leg Pete", role: "Cook", loyalty: 75, health: 50 },
];

// --- Components ---

const Card = ({ children, className, title, icon: Icon }: { children: React.ReactNode, className?: string, title: string, icon: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={cn("bg-[#1a1a1a] border border-[#333] p-6 rounded-lg relative overflow-hidden group", className)}
  >
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-[#d4af37] font-serif italic text-xl tracking-wide">{title}</h3>
      <Icon className="text-[#d4af37]/50 group-hover:text-[#d4af37] transition-colors" size={20} />
    </div>
    {children}
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
  </motion.div>
);

const Stat = ({ label, value, trend }: { label: string, value: string, trend?: string }) => (
  <div className="flex flex-col">
    <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-1">{label}</span>
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-bold text-zinc-100 font-mono">{value}</span>
      {trend && <span className="text-[10px] text-emerald-500 font-mono">+{trend}</span>}
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: "dashboard", label: "The Cove", icon: Anchor },
    { id: "treasure", label: "Loot", icon: Coins },
    { id: "crew", label: "Scallywags", icon: Users },
    { id: "map", label: "Charts", icon: MapIcon },
    { id: "ship", label: "Fleet", icon: Ship },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-[#d4af37] selection:text-black">
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-full bg-[#111] border-r border-[#222] transition-all duration-300 z-50",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-4 border-b border-[#222]">
          <div className="w-10 h-10 bg-[#d4af37] rounded flex items-center justify-center text-black">
            <Skull size={24} />
          </div>
          {isSidebarOpen && <span className="font-serif italic text-xl text-[#d4af37]">Blackbeard's</span>}
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-4 p-3 rounded-md transition-all group",
                activeTab === item.id 
                  ? "bg-[#d4af37] text-black" 
                  : "hover:bg-[#222] text-zinc-500 hover:text-zinc-100"
              )}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute bottom-6 right-6 p-2 hover:bg-[#222] rounded-full transition-colors"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "transition-all duration-300 min-h-screen p-8",
        isSidebarOpen ? "ml-64" : "ml-20"
      )}>
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#d4af37] mb-2">
              <Compass size={16} className="animate-spin-slow" />
              <span className="text-xs uppercase tracking-[0.3em] font-mono">Current Position: 18.4° N, 64.6° W</span>
            </div>
            <h1 className="text-5xl font-serif italic text-zinc-100">Captain's Log</h1>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#222] border border-[#333] hover:border-[#d4af37] transition-colors rounded text-sm uppercase tracking-widest font-mono">
              <Plus size={16} />
              New Raid
            </button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Stats Overview */}
          <Card title="Fleet Status" icon={Ship} className="lg:col-span-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <Stat label="Total Gold" value="42,850" trend="12%" />
              <Stat label="Crew Count" value="128" trend="4" />
              <Stat label="Ships" value="3" />
              <Stat label="Bounty" value="1.2M" />
            </div>
            <div className="mt-8 h-2 w-full bg-[#222] rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "75%" }}
                className="h-full bg-[#d4af37]"
              />
            </div>
            <p className="mt-2 text-[10px] uppercase tracking-widest text-zinc-500 font-mono">Morale Level: High Seas</p>
          </Card>

          {/* Alerts */}
          <Card title="Warnings" icon={AlertTriangle} className="border-red-900/30">
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-red-950/20 border border-red-900/30 rounded">
                <TrendingUp className="text-red-500 shrink-0" size={16} />
                <div>
                  <p className="text-sm text-zinc-200">British Navy spotted near Tortuga</p>
                  <p className="text-[10px] text-zinc-500 font-mono">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-900/30 rounded">
                <Users className="text-amber-500 shrink-0" size={16} />
                <div>
                  <p className="text-sm text-zinc-200">Mutiny risk rising in 'The Siren'</p>
                  <p className="text-[10px] text-zinc-500 font-mono">5 hours ago</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Treasure List */}
          <Card title="Recent Loot" icon={Coins} className="lg:col-span-2">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-sm">
                <thead>
                  <tr className="border-b border-[#222] text-zinc-500 uppercase text-[10px] tracking-widest">
                    <th className="pb-4 font-normal">Item</th>
                    <th className="pb-4 font-normal">Location</th>
                    <th className="pb-4 font-normal">Value</th>
                    <th className="pb-4 font-normal">Status</th>
                    <th className="pb-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222]">
                  {TREASURES.map((item) => (
                    <tr key={item.id} className="group hover:bg-[#222]/30 transition-colors">
                      <td className="py-4 text-zinc-100">{item.name}</td>
                      <td className="py-4 text-zinc-400 italic">{item.location}</td>
                      <td className="py-4 text-[#d4af37]">{item.value} G</td>
                      <td className="py-4">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] uppercase tracking-tighter",
                          item.status === "Secured" ? "bg-emerald-500/10 text-emerald-500" :
                          item.status === "Buried" ? "bg-amber-500/10 text-amber-500" :
                          item.status === "Cursed" ? "bg-purple-500/10 text-purple-500" :
                          "bg-blue-500/10 text-blue-500"
                        )}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity text-zinc-500 hover:text-[#d4af37]">
                          <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Crew Loyalty */}
          <Card title="Crew Loyalty" icon={Sword}>
            <div className="space-y-6">
              {CREW.map((member) => (
                <div key={member.id} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-zinc-100 font-medium">{member.name}</p>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">{member.role}</p>
                    </div>
                    <span className={cn(
                      "text-xs font-mono",
                      member.loyalty > 80 ? "text-emerald-500" :
                      member.loyalty > 50 ? "text-amber-500" : "text-red-500"
                    )}>
                      {member.loyalty}%
                    </span>
                  </div>
                  <div className="h-1 w-full bg-[#222] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${member.loyalty}%` }}
                      viewport={{ once: true }}
                      className={cn(
                        "h-full",
                        member.loyalty > 80 ? "bg-emerald-500" :
                        member.loyalty > 50 ? "bg-amber-500" : "bg-red-500"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>

      {/* Decorative Elements */}
      <div className="fixed bottom-0 right-0 p-12 pointer-events-none opacity-5">
        <Skull size={400} />
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
}
