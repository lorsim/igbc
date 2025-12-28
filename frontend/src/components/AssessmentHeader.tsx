type Props = {
  name: string;
  setName: (value: string) => void;
  level: "Certified" | "Silver" | "Gold" | "Platinum";
  setLevel: (value: Props["level"]) => void;
  onSave: () => void;
};

export const AssessmentHeader = ({
  name,
  setName,
  level,
  setLevel,
  onSave
}: Props) => (
  <div className="flex flex-wrap gap-3">
    <input
      className="border px-3 py-2 rounded"
      placeholder="Assessment name"
      value={name}
      onChange={e => setName(e.target.value)}
    />

    <select
      className="border px-3 py-2 rounded"
      value={level}
      onChange={e => setLevel(e.target.value as Props["level"])}
    >
      <option>Certified</option>
      <option>Silver</option>
      <option>Gold</option>
      <option>Platinum</option>
    </select>

    <button
      className="bg-black text-white px-4 rounded"
      onClick={onSave}
    >
      Save & Generate PDF
    </button>
  </div>
);
