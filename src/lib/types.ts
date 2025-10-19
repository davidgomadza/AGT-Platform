export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  currency: 'AGT-1' | 'AGT-2' | 'BTCGT' | 'BTCYT';
  status: 'Completed' | 'Pending' | 'Failed';
};
