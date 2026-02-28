import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    step: "1",
    title: "Create a Profile",
    description: "Sign up and claim your unique custom URL.",
    color: "from-violet-500/20 to-violet-500/5",
  },
  {
    step: "2",
    title: "Connect Wallet",
    description: "Link your MetaMask to receive ETH directly.",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    step: "3",
    title: "Get Funded",
    description: "Share your link and let supporters fund your work.",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
];

export function FeatureSteps() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {steps.map((item) => (
        <Card
          key={item.step}
          className={`bg-gradient-to-b ${item.color} border-white/5 backdrop-blur-sm`}
        >
          <CardContent className="pt-6 text-left">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-4 text-sm font-bold">
              {item.step}
            </div>
            <h3 className="font-semibold mb-1">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
