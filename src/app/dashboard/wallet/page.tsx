import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TransactionHistoryTable } from "@/components/transaction-history-table";
import { balances, transactions } from "@/lib/mock-data";
import { DollarSign, HeartPulse } from "lucide-react";

export default function WalletPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AGT-1 Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{balances['AGT-1'].toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Utility Token</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AGT-2 Balance</CardTitle>
            <HeartPulse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{balances['AGT-2'].toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Activation Token</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <TransactionHistoryTable transactions={transactions} />
        </CardContent>
      </Card>
    </div>
  );
}
