export type Card = {
  id: string;
  set_name: string;
  name: string;
  variation: string | null;
  target_price: string | null;
};

export type Deal = {
  id: number;
  title: string | null;
  url: string | null;
  price: string;
  shipping: string | null;
  total: string;
  target: string | null;
  alerted_at: string;
};

