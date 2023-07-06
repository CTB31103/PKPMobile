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

export interface ICardDetails {
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  brand: ICardBrand;
  complete: boolean;
}

export type ICardBrand =
  | 'AmericanExpress'
  | 'DinersClub'
  | 'Discover'
  | 'JCB'
  | 'MasterCard'
  | 'UnionPay'
  | 'Visa'
  | 'Unknown';

export interface IBankAccount extends IPaymentInfo {
  routingNumber: string;
  status: string;
  bankName: string;
}
