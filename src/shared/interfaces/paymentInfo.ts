export enum PaymentKind {
  Bank = 'BANK',
  Card = 'CARD',
}

export enum BankStatus {
  New = 'New',
  Err = 'Error',
}

export interface IPaymentInfo {
  paymentKind: string;
  paymentId: string;
  lastFour: string;
  currency: string;
  country: string;
  defaultMethod: boolean;
  disabled: boolean;
  name: string;
}

export interface ICardInfo extends IPaymentInfo {
  brand: string;
  expiryMonth: number;
  expiryYear: number;
}

export interface IBankAccount extends IPaymentInfo {
  routingNumber: string;
  status: string;
  bankName: string;
}
