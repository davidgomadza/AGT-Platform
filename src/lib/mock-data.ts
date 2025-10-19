import type { Transaction } from './types';

export const balances = {
  'AGT-1': 1500.75,
  'AGT-2': 250.5,
};

export const transactions: Transaction[] = [
  {
    id: 'txn_1',
    date: '2024-07-22',
    description: 'Purchase of AGT-1',
    amount: 500,
    currency: 'AGT-1',
    status: 'Completed',
  },
  {
    id: 'txn_2',
    date: '2024-07-21',
    description: 'Transfer to user_xyz',
    amount: -100,
    currency: 'AGT-1',
    status: 'Completed',
  },
  {
    id: 'txn_3',
    date: '2024-07-20',
    description: 'Body Activation',
    amount: -50,
    currency: 'AGT-1',
    status: 'Completed',
  },
  {
    id: 'txn_4',
    date: '2024-07-20',
    description: 'Body Activation',
    amount: 50,
    currency: 'AGT-2',
    status: 'Completed',
  },
  {
    id: 'txn_5',
    date: '2024-07-19',
    description: 'Incoming transfer from user_abc',
    amount: 250.75,
    currency: 'AGT-1',
    status: 'Completed',
  },
  {
    id: 'txn_6',
    date: '2024-07-18',
    description: 'Purchase of BTCAGT',
    amount: -1000,
    currency: 'BTCAGT',
    status: 'Pending',
  },
  {
    id: 'txn_7',
    date: '2024-07-17',
    description: 'Paypal Purchase',
    amount: 900,
    currency: 'AGT-1',
    status: 'Completed',
  },
  {
    id: 'txn_8',
    date: '2024-07-16',
    description: 'Failed transfer',
    amount: -200,
    currency: 'AGT-2',
    status: 'Failed',
  },
];
