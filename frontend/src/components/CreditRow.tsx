import { type Credit, type Selection } from "../types";

type Props = {
  credit: Credit;
  selection?: Selection;
  onBucketChange: (creditId: string, bucket: Selection["bucket"]) => void;
  onNotesChange: (creditId: string, notes: string) => void;
};

export const CreditRow = ({
  credit,
  selection,
  onBucketChange,
  onNotesChange
}: Props) => (
  <div className="p-4 space-y-2">
    <div className="font-semibold">
      {credit.code} – {credit.title}
      {credit.isRequired && (
        <span className="ml-2 text-red-600">(Required)</span>
      )}
    </div>

    <div className="flex gap-2">
      {(["YES", "MAYBE", "NO"] as const).map(bucket => (
        <button
          key={bucket}
          onClick={() => onBucketChange(credit._id, bucket)}
          className={`px-3 py-1 border rounded ${
            selection?.bucket === bucket ? "bg-black text-white" : ""
          }`}
        >
          {bucket}
        </button>
      ))}
    </div>

    <textarea
      className="w-full border rounded px-3 py-2"
      placeholder="Notes"
      value={selection?.notes ?? ""}
      onChange={e => onNotesChange(credit._id, e.target.value)}
    />
  </div>
);
