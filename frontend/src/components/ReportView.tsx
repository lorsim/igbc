type Props = {
  loading: boolean;
  error: string;
  downloading: boolean;
  onDownload: () => void;
  onBack: () => void;
  onRetry: () => void;
};

export const ReportView = ({
  loading,
  error,
  downloading,
  onDownload,
  onBack,
  onRetry
}: Props) => {
  if (loading) return <div className="p-6">Preparing report…</div>;

  if (error) {
    return (
      <div className="p-6 space-y-3">
        <div className="text-red-700 font-semibold">Report error</div>
        <div className="text-sm text-slate-700">{error}</div>

        <div className="flex gap-2">
          <button className="border px-4 py-2 rounded" onClick={onBack}>
            Back
          </button>
          <button className="bg-black text-white px-4 py-2 rounded" onClick={onRetry}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-3">
      <div className="text-lg font-semibold">Report Ready</div>
      <div className="text-sm text-slate-700">
        This PDF includes all categories and credits. Untouched credits default to NO.
      </div>

      <button
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-60"
        onClick={onDownload}
        disabled={downloading}
      >
        {downloading ? "Generating PDF…" : "Download PDF"}
      </button>
    </div>
  );
};
