import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: "0%", label: "Platform Fees", icon: "💸" },
  { value: "100%", label: "On-Chain", icon: "⛓️" },
  { value: "<1s", label: "Settlement", icon: "⚡" },
  { value: "∞", label: "Transparency", icon: "🔍" },
];

export function StatsSection() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className="border-white/5 bg-white/[0.02] text-center"
        >
          <CardContent className="pt-5 pb-4">
            <span className="text-2xl mb-1 block">{stat.icon}</span>
            <p className="text-2xl font-extrabold tracking-tight">
              {stat.value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
