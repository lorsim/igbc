import type { Category, Credit, Selection } from "../types";

export type CreditWithSelection = Credit & { selection: Selection };

export type Group = {
  key: string;
  meta?: Category;
  credits: CreditWithSelection[];
};
