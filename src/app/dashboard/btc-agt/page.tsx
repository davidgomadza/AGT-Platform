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

export default function BtcAgtSalePage() {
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
      description: `Thank you, ${values.fullName}. We will contact you at ${values.email} with instructions.`,
    });
    form.reset();
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Bitcoin className="w-10 h-10 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Bitcoin AGT (BTCAGT) Sale</h1>
            <p className="text-muted-foreground">A unique investment opportunity.</p>
          </div>
        </div>
        <p>
          Bitcoin AGT (BTCAGT) is a special token that bridges the AGT ecosystem with the power and stability of the Bitcoin network. It represents a share in the future profits of the entire AGT Platform, offering a unique investment vehicle for those who believe in our long-term vision.
        </p>
        <h3 className="text-xl font-semibold">Key Features:</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Backed by the security of the Bitcoin blockchain.</li>
          <li>Entitles holders to a percentage of platform revenue.</li>
          <li>Limited supply, ensuring scarcity and value potential.</li>
          <li>Can be traded on select decentralized exchanges.</li>
        </ul>
        <p className="font-semibold">
          To purchase BTCAGT, please fill out the inquiry form. Our team will contact you with payment instructions and to finalize the transaction.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Purchase Inquiry Form</CardTitle>
          <CardDescription>Start the process of acquiring BTCAGT.</CardDescription>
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
                      <Input placeholder="John Doe" {...field} />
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
                      <Input type="email" placeholder="you@example.com" {...field} />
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
                    <FormLabel>Desired Amount (USD)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="5000" {...field} />
                    </FormControl>
                    <FormDescription>The USD equivalent you wish to invest.</FormDescription>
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
