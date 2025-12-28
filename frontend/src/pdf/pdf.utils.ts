import { pdf, type DocumentProps } from "@react-pdf/renderer";
import type { ReactElement } from "react";

export const downloadPdf = async (
  doc: ReactElement<DocumentProps>,
  filename: string
): Promise<void> => {
  const blob = await pdf(doc).toBlob();
  const url = URL.createObjectURL(blob);

  const link = window.document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
};
