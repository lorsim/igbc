export type Category = {
  key: string;
  name: string;
  possiblePoints: number;
};

export type Credit = {
  _id: string;
  categoryKey: string;
  code: string;
  title: string;
  maxPoints?: number | null;
  isRequired: boolean;
};

export type Selection = {
  creditId: string;
  bucket: "YES" | "MAYBE" | "NO";
  notes?: string;
};

export type Assessment = {
  _id: string;
  name: string;
  certificationLevel: "Certified" | "Silver" | "Gold" | "Platinum";
  selections: Selection[];
};
