export enum TicketKind {
  Redeemable = "Redeemable",
  Purchasable = "Purchasable",
}

export enum TicketType {
  General = "General",
  Couples = "Couples",
  VIP = "VIP",
  OTHER = "Other",
}

export const ALL_TICKET_TYPES = [
  TicketType.General,
  TicketType.Couples,
  TicketType.VIP,
  TicketType.OTHER,
];

export interface ITicket {
  ticketId: string;
  ticketKind: TicketKind;
  ticketType: TicketType;

  price: number;

  title: string;
  desc: string;
  instructions: string;

  eventDates: string[];

  private: boolean;
}

export interface IPurchaseTicket extends ITicket {
  groupId: string;
  sold: number;
  quantity: number;
}

export interface IRedeemTicket extends ITicket {
  customerId: string;
  orderId: string;

  scanned: boolean;
}
