import type { Category, Credit, Assessment, Selection } from "../types";

const BASE = import.meta.env.VITE_API_BASE_URL as string;

const parseJson = async <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }
  return (await res.json()) as T;
};

export const fetchCategories = async (): Promise<{
  categories: Category[];
}> => {
  try {
    const res = await fetch(`${BASE}/api/categories`);
    return await parseJson<{ categories: Category[] }>(res);
  } catch (error) {
    console.error("fetchCategories failed", error);
    throw error;
  }
};

export const fetchAllCredits = async (): Promise<{ credits: Credit[] }> => {
  try {
    const res = await fetch(`${BASE}/api/credits`);
    return await parseJson<{ credits: Credit[] }>(res);
  } catch (error) {
    console.error("fetchAllCredits failed", error);
    throw error;
  }
};

export const fetchCredits = async (
  categoryKey: string
): Promise<{ credits: Credit[] }> => {
  try {
    const res = await fetch(
      `${BASE}/api/credits?categoryKey=${encodeURIComponent(categoryKey)}`
    );
    return await parseJson<{ credits: Credit[] }>(res);
  } catch (error) {
    console.error("fetchCredits failed", error);
    throw error;
  }
};

type CreateAssessmentPayload = {
  name: string;
  certificationLevel: Assessment["certificationLevel"];
  selections: Selection[];
};

export const createAssessment = async (
  payload: CreateAssessmentPayload
): Promise<{ assessment: Assessment }> => {
  try {
    const res = await fetch(`${BASE}/api/assessments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    return await parseJson<{ assessment: Assessment }>(res);
  } catch (error) {
    console.error("createAssessment failed", error);
    throw error;
  }
};

export const getAssessmentById = async (
  id: string
): Promise<{ assessment: Assessment }> => {
  try {
    const res = await fetch(`${BASE}/api/assessments/${id}`);
    return await parseJson<{ assessment: Assessment }>(res);
  } catch (error) {
    console.error("getAssessmentById failed", error);
    throw error;
  }
};
