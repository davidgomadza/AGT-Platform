import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { DollarSign, HeartPulse, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function PurchasePage() {
  return (
    <div className="space-y-8">
       <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Purchase Tokens</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Acquire AGT-1 and AGT-2 tokens easily and securely via PayPal.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <DollarSign className="w-8 h-8 text-primary" />
              <div>
                <CardTitle>Purchase AGT-1</CardTitle>
                <CardDescription>The utility token for the AGT Platform.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">
              Purchase AGT-1 tokens to perform transactions, pay fees, and convert to AGT-2 for Body Activation. Your purchase will be processed securely through PayPal.
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href="https://www.paypal.com" target="_blank" rel="noopener noreferrer">
                Buy AGT-1 with PayPal
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <HeartPulse className="w-8 h-8 text-primary" />
              <div>
                <CardTitle>Purchase AGT-2</CardTitle>
                <CardDescription>The key to our life extension services.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">
              Directly acquire AGT-2 tokens to participate in the Body Activation process. This is a limited-time offer for early supporters. Processed securely via PayPal.
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href="https://www.paypal.com" target="_blank" rel="noopener noreferrer">
                Buy AGT-2 with PayPal
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
