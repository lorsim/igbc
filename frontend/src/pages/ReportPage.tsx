import { useNavigate, useParams } from "react-router-dom";
import { AssessmentReport } from "../pdf/AssessmentReport";
import { usePdfDownload } from "../hooks/usePdfDownload";
import { useReportData } from "../hooks/useReportData";
import { ReportView } from "../components/ReportView";

export const ReportPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { loading, error: loadError, assessment, grouped } = useReportData(id);
  const { downloading, error: pdfError, run } = usePdfDownload();

  const error = loadError || pdfError;

  const onDownload = async () => {
    if (!assessment) return;
    await run(
      <AssessmentReport assessment={assessment} groupedCredits={grouped} />,
      `${assessment.name}.pdf`
    );
  };

  return (
    <ReportView
      loading={loading}
      error={error}
      downloading={downloading}
      onDownload={onDownload}
      onBack={() => navigate("/")}
      onRetry={() => window.location.reload()}
    />
  );
};
