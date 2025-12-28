import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { type Category, type Credit, type Selection } from "../types";
import { fetchCategories, fetchCredits, createAssessment } from "../lib/api";
import { AssessmentHeader } from "../components/AssessmentHeader";
import { CategoryTabs } from "../components/CategoryTabs";
import { CreditRow } from "../components/CreditRow";
import { SummaryBar } from "../components/SummaryBar";

export const AssessmentPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeKey, setActiveKey] = useState<string>("");
  const [credits, setCredits] = useState<Credit[]>([]);
  const [selections, setSelections] = useState<Record<string, Selection>>({});
  const [name, setName] = useState<string>("");
  const [level, setLevel] = useState<"Certified" | "Silver" | "Gold" | "Platinum">("Gold");

  const navigate = useNavigate();

  useEffect(() => {
    const loadCategories = async () => {
        try {
            const { categories } = await fetchCategories();
            setCategories(categories);

            if (categories.length > 0) {
                setActiveKey(categories[0].key);
            }
        } catch (error) {
            console.error("Failed to load categories", error);
        }
    };

    loadCategories();
  }, []);
    
  useEffect(() => {
    const loadCredits = async () => {
        if (!activeKey) return;

        try {
        const { credits } = await fetchCredits(activeKey);
        setCredits(credits);
        } catch (error) {
        console.error("Failed to load credits", error);
        }
    };

    loadCredits();
  }, [activeKey]);

  const setBucket = (creditId: string, bucket: Selection["bucket"]) => {
    setSelections(prev => ({
      ...prev,
      [creditId]: {
        creditId,
        bucket,
        notes: prev[creditId]?.notes
      }
    }));
  };

  const setNotes = (creditId: string, notes: string) => {
    setSelections(prev => ({
      ...prev,
      [creditId]: {
        creditId,
        bucket: prev[creditId]?.bucket ?? "NO",
        notes
      }
    }));
  };

  const saveAssessment = async () => {
    const res = await createAssessment({
      name,
      certificationLevel: level,
      selections: Object.values(selections)
    });

    navigate(`/report/${res.assessment._id}`);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <AssessmentHeader
        name={name}
        setName={setName}
        level={level}
        setLevel={setLevel}
        onSave={saveAssessment}
      />

      <CategoryTabs
        categories={categories}
        activeKey={activeKey}
        onChange={setActiveKey}
      />

      <SummaryBar credits={credits} selections={selections} />

      <div className="bg-white border rounded-xl divide-y">
        {credits.map(credit => (
          <CreditRow
            key={credit._id}
            credit={credit}
            selection={selections[credit._id]}
            onBucketChange={setBucket}
            onNotesChange={setNotes}
          />
        ))}
      </div>
    </div>
  );
};
