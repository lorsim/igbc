import { type Category } from "../types";

type Props = {
  categories: Category[];
  activeKey: string;
  onChange: (key: string) => void;
};

export const CategoryTabs = ({ categories, activeKey, onChange }: Props) => (
  <div className="flex gap-2 overflow-x-auto">
    {categories.map(category => (
      <button
        key={category.key}
        onClick={() => onChange(category.key)}
        className={`px-4 py-2 border rounded ${
          activeKey === category.key ? "bg-black text-white" : ""
        }`}
        title={category.name}
      >
        {category.key}
      </button>
    ))}
  </div>
);
