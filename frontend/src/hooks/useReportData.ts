import { useEffect, useMemo, useState } from "react";
import {
  fetchAllCredits,
  fetchCategories,
  getAssessmentById,
} from "../lib/api";
import type { Assessment, Category, Credit, Selection } from "../types";
import type { Group, CreditWithSelection } from "../pdf/types";

export const useReportData = (id?: string) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [credits, setCredits] = useState<Credit[]>([]);

  useEffect(() => {
    const run = async () => {
      if (!id) return;

      setLoading(true);
      setError("");

      try {
        const [assessment, category, credit] = await Promise.all([
          getAssessmentById(id),
          fetchCategories(),
          fetchAllCredits(),
        ]);

        setAssessment(assessment.assessment);
        setCategories(category.categories);
        setCredits(credit.credits);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load report data");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [id]);

  const grouped: Group[] = useMemo(() => {
    if (!assessment) return [];

    const selectionByCreditId = new Map<string, Selection>();
    assessment.selections.forEach((selection) =>
      selectionByCreditId.set(selection.creditId, selection)
    );

    const categoryOrder = new Map<string, number>();
    categories.forEach((category, idx) => categoryOrder.set(category.key, idx));

    const categoryMeta = new Map<string, Category>();
    categories.forEach((category) => categoryMeta.set(category.key, category));

    const groups = new Map<string, CreditWithSelection[]>();

    credits.forEach((credit) => {
      const selection = selectionByCreditId.get(credit._id) ?? {
        creditId: credit._id,
        bucket: "NO",
        notes: "",
      };

      const list = groups.get(credit.categoryKey) ?? [];
      list.push({ ...credit, selection });
      groups.set(credit.categoryKey, list);
    });

    const orderedKeys = Array.from(groups.keys()).sort((a, b) => {
      return (categoryOrder.get(a) ?? 999) - (categoryOrder.get(b) ?? 999);
    });

    return orderedKeys.map((key) => ({
      key,
      meta: categoryMeta.get(key),
      credits: (groups.get(key) ?? []).sort((x, y) =>
        x.code.localeCompare(y.code)
      ),
    }));
  }, [assessment, categories, credits]);

  return { loading, error, assessment, grouped };
};
