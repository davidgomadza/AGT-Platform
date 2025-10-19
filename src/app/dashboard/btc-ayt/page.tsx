'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Bitcoin, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

const purchaseFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  amount: z.coerce.number().positive("Amount must be a positive number."),
})

export default function BtcAytSalePage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof purchaseFormSchema>>({
    resolver: zodResolver(purchaseFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      amount: 0,
    },
  })

  function onSubmit(values: z.infer<typeof purchaseFormSchema>) {
    toast({
      title: "Purchase Inquiry Submitted",
      description: `Thank you, ${values.fullName}. We will contact you about your BTCYT inquiry.`,
    });
    form.reset();
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Bitcoin className="w-10 h-10 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Bitcoinayt (BTCYT) Sale</h1>
            <p className="text-muted-foreground">The Next Generation Asset.</p>
          </div>
        </div>
        <p>
          Bitcoinayt (BTCYT) is our premium, next-generation digital asset. It combines the principles of AGT with advanced yield protocols, offering holders unique benefits and rewards within our expanding technological landscape.
        </p>
        <h3 className="text-xl font-semibold">Key Features:</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Advanced Yield Farming capabilities.</li>
          <li>Governance rights in future platform developments.</li>
          <li>Exclusive access to alpha-stage technologies.</li>
          <li>Highest tier of revenue sharing from platform profits.</li>
        </ul>
        <p className="font-semibold">
          BTCYT is available to accredited investors and strategic partners. To express interest, please complete the form. Our investor relations team will be in touch.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>BTCYT Purchase Inquiry</CardTitle>
          <CardDescription>Express your interest in acquiring BTCYT.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Smith" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="jane@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Intended Investment (USD)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="25000" {...field} />
                    </FormControl>
                    <FormDescription>The USD equivalent you intend to invest.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                <Send className="mr-2 h-4 w-4" />
                Submit Inquiry
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
