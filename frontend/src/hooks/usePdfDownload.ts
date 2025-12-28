import { useState } from "react";
import type { ReactElement } from "react";
import type { DocumentProps } from "@react-pdf/renderer";
import { downloadPdf } from "../pdf/pdf.utils";

export const usePdfDownload = () => {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string>("");

  const run = async (doc: ReactElement<DocumentProps>, filename: string) => {
    setDownloading(true);
    setError("");

    try {
      await downloadPdf(doc, filename);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to generate PDF");
      throw e;
    } finally {
      setDownloading(false);
    }
  };

  return { downloading, error, run };
};
