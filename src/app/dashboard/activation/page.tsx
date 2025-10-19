'use client'

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Sparkles, ArrowRight } from "lucide-react"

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { balances } from "@/lib/mock-data"
import { Separator } from "@/components/ui/separator"

const activationFormSchema = z.object({
  agt1Amount: z.coerce.number().positive({
    message: "Amount must be positive.",
  }).max(balances['AGT-1'], { message: `Insufficient AGT-1 balance. Max: ${balances['AGT-1']}` }),
})

const CONVERSION_RATE = 0.5; // 1 AGT-1 = 0.5 AGT-2

export default function ActivationPage() {
  const { toast } = useToast();
  const [agt2Result, setAgt2Result] = useState(0);

  const form = useForm<z.infer<typeof activationFormSchema>>({
    resolver: zodResolver(activationFormSchema),
    defaultValues: {
      agt1Amount: 0,
    },
  })

  const handleAmountChange = (value: number) => {
    setAgt2Result(value * CONVERSION_RATE);
  }

  function onSubmit(values: z.infer<typeof activationFormSchema>) {
    toast({
      title: "Activation Successful",
      description: `You have converted ${values.agt1Amount} AGT-1 to ${agt2Result} AGT-2.`,
    });
    form.reset();
    setAgt2Result(0);
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Body Activation</CardTitle>
        <CardDescription>Convert your AGT-1 tokens into AGT-2 to enable life extension services.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="agt1Amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>AGT-1 to Convert</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      placeholder="0.00" 
                      {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        handleAmountChange(parseFloat(e.target.value) || 0);
                      }} 
                    />
                  </FormControl>
                  <FormDescription>
                    Your current balance: {balances['AGT-1'].toLocaleString()} AGT-1
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-center gap-4 text-muted-foreground">
                <div className="text-center">
                    <p className="text-sm">You Convert</p>
                    <p className="font-bold text-lg text-foreground">{form.watch('agt1Amount') || 0} AGT-1</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0" />
                <div className="text-center">
                    <p className="text-sm">You Receive</p>
                    <p className="font-bold text-lg text-primary">{agt2Result.toLocaleString()} AGT-2</p>
                </div>
            </div>

            <Separator />
            
            <div className="text-sm text-center text-muted-foreground">
              <p>Conversion Rate: 1 AGT-1 = {CONVERSION_RATE} AGT-2.</p>
              <p className="font-semibold">This process is irreversible.</p>
            </div>
            
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={!form.formState.isValid || form.watch('agt1Amount') <= 0}>
              <Sparkles className="mr-2 h-4 w-4" />
              Activate
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
