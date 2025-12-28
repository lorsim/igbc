import { type Credit, type Selection } from "../types";

type Props = {
  credits: Credit[];
  selections: Record<string, Selection>;
};

export const SummaryBar = ({ credits, selections }: Props) => {
  let yes = 0;
  let maybe = 0;

  credits.forEach(credit => {
    const sel = selections[credit._id];
    const points = credit.maxPoints ?? 0;

    if (sel?.bucket === "YES") yes += points;
    if (sel?.bucket === "MAYBE") maybe += points;
  });

  return (
    <div className="text-sm text-slate-700">
      YES: {yes} | MAYBE: {maybe} | Potential: {yes + maybe}
    </div>
  );
};
