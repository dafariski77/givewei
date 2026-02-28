import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: "🛡️",
    title: "No Middleman",
    description:
      "Donations go directly to the creator's wallet via smart contract. No platform holds your funds.",
  },
  {
    icon: "🌍",
    title: "Global & Borderless",
    description:
      "Anyone with a wallet can support creators worldwide. No banking restrictions, no currency conversions.",
  },
  {
    icon: "📜",
    title: "Immutable Records",
    description:
      "Every donation is permanently recorded on the blockchain. Fully auditable and tamper-proof.",
  },
  {
    icon: "🔐",
    title: "Self-Custody",
    description:
      "Creators own their wallets and keys. Funds are always under their full control.",
  },
  {
    icon: "🚀",
    title: "Instant Payouts",
    description:
      "No waiting days for bank transfers. ETH arrives in the creator's wallet within seconds.",
  },
  {
    icon: "💎",
    title: "Built on Ethereum",
    description:
      "Powered by the most trusted smart contract platform. Battle-tested security and reliability.",
  },
];

export function BenefitsSection() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-2">
          Why Choose GiveWei?
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Traditional platforms take up to 30% in fees. We take zero. Here's why
          creators are switching.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {benefits.map((benefit) => (
          <Card
            key={benefit.title}
            className="border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
          >
            <CardContent className="pt-6">
              <span className="text-3xl mb-3 block">{benefit.icon}</span>
              <h3 className="font-semibold mb-1">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
