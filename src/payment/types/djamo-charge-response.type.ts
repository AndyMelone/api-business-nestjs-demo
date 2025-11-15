export interface DjamoChargeResponse {
  id: string;
  amount: number;
  description: string;
  status: 'created' | 'paid' | 'refunded' | 'dropped';
  paymentUrl?: string;
  metadata?: Record<string, any>;
}
