'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Send } from "lucide-react"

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { balances } from "@/lib/mock-data"

const transferFormSchema = z.object({
  recipient: z.string().min(10, {
    message: "Recipient address must be at least 10 characters.",
  }),
  amount: z.coerce.number().positive({
    message: "Amount must be positive.",
  }),
  coin: z.enum(["AGT-1", "AGT-2"], {
    required_error: "You need to select a coin type.",
  }),
})

export default function TransferPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof transferFormSchema>>({
    resolver: zodResolver(transferFormSchema),
    defaultValues: {
      recipient: "",
      amount: 0,
    },
  })

  function onSubmit(values: z.infer<typeof transferFormSchema>) {
    toast({
      title: "Transfer Initiated",
      description: `Sending ${values.amount} ${values.coin} to ${values.recipient}.`,
    });
    form.reset();
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Transfer Coins</CardTitle>
        <CardDescription>Send AGT-1 or AGT-2 to another user.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="recipient"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Recipient Address</FormLabel>
                  <FormControl>
                    <Input placeholder="0x..." {...field} />
                  </FormControl>
                  <FormDescription>
                    Enter the wallet address of the recipient.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="coin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Coin</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a coin to transfer" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="AGT-1">AGT-1</SelectItem>
                        <SelectItem value="AGT-2">AGT-2</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      You have {balances[form.watch('coin') || 'AGT-1'].toLocaleString()} {form.watch('coin')}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormDescription>
                      The amount of tokens to send.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full md:w-auto bg-accent hover:bg-accent/90">
              <Send className="mr-2 h-4 w-4" />
              Transfer
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
