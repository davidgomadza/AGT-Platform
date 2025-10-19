import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { DollarSign, Zap, Briefcase, HeartPulse } from "lucide-react";

export default function InfoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">AGT Platform Overview</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Understanding the revolutionary technology behind AGT.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>What is AGT Technology?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              AGT (Advanced Generation Technology) is a pioneering platform that integrates blockchain with biotechnology to push the boundaries of human potential. Our core mission is to provide tools for enhancing life and investing in a longer, healthier future. The entire ecosystem is powered by a unique two-coin system, designed to separate utility and long-term investment in our core life-extension technology.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-medium">AGT-1: The Utility Token</CardTitle>
            <DollarSign className="w-6 h-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              AGT-1 is the primary utility token of the AGT Platform. It's the lifeblood of our ecosystem, used for all standard transactions, transfers, and platform fees.
            </p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm">
              <li><span className="font-semibold">Gateway to the Ecosystem:</span> Required to access platform features.</li>
              <li><span className="font-semibold">Transactional Currency:</span> Used for sending and receiving value between users.</li>
              <li><span className="font-semibold">Convertible Asset:</span> The only way to create AGT-2 is by converting AGT-1.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-medium">AGT-2: The Activation Token</CardTitle>
            <HeartPulse className="w-6 h-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              AGT-2 represents a stake in our core mission. It is exclusively used to enable the "Body Activation" process, our proprietary life extension service.
            </p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm">
              <li><span className="font-semibold">Exclusive Access:</span> Solely used for the Body Activation process.</li>
              <li><span className="font-semibold">Value Accrual:</span> Designed as a long-term asset tied to the success of our technology.</li>
              <li><span className="font-semibold">Non-transferable by default:</span> Emphasizes its role as a personal stake, not a speculative currency.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>The Two-Coin System</CardTitle>
            <CardDescription>
              A symbiotic relationship for a stable and growing ecosystem.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4">
              <Briefcase className="h-8 w-8 text-primary mt-1" />
              <div>
                <h3 className="font-semibold">Utility and Stability</h3>
                <p className="text-sm text-muted-foreground">
                  By separating the daily utility functions (AGT-1) from the long-term technological stake (AGT-2), we create a more stable environment. AGT-1 can be used freely without impacting the core value proposition locked in AGT-2.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Zap className="h-8 w-8 text-accent mt-1" />
              <div>
                <h3 className="font-semibold">Controlled Conversion</h3>
                <p className="text-sm text-muted-foreground">
                  The conversion from AGT-1 to AGT-2 is a one-way process. This controlled mechanism ensures that the supply of AGT-2 is directly tied to genuine interest in our Body Activation technology, preventing inflation and rewarding early adopters.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
