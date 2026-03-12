export interface GTMEvent {
  event: string;
  [key: string]: unknown;
}

export interface GTMPageViewEvent extends GTMEvent {
  event: "page_view";
  page_path: string;
  page_title?: string;
}

export interface GTMInteractionEvent extends GTMEvent {
  event: string;
  [key: string]: unknown;
}

export interface GTMPurchaseEvent extends GTMEvent {
  event: "purchase";
  value: number;
  currency: string;
  transaction_id: string;
  items?: GTMItem[];
}

export interface GTMItem {
  item_id: string;
  item_name: string;
  price?: number;
  quantity?: number;
}

export type GTMPushPayload =
  | GTMPageViewEvent
  | GTMPurchaseEvent
  | GTMInteractionEvent;
