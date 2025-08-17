// src/app/[components]/Table.tsx
import React from "react";
import { Dataset } from "@/app/types/dataset";

interface TableProps {
  title: string;
  data: Dataset;
  fields: string[];
  fieldLabels?: Record<string, string>;
}

const validYears = ["2020", "2021", "2022", "2023", "2024"];

const Table: React.FC<TableProps> = ({ title, data, fields, fieldLabels }) => {
  const years = Object.keys(data.dimension.Vuosi.category.index).filter((y) =>
    validYears.includes(y)
  );

  const areas = Object.keys(data.dimension.Alue.category.index);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">{title}</h1>

      {areas.map((area) => (
        <div key={area} className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-center">
            {data.dimension.Alue.label[area]}
          </h2>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-4 py-2">Vuosi</th>
                  {fields.map((f) => (
                    <th key={f} className="px-4 py-2">
                      {fieldLabels?.[f] ?? data.dimension.Tiedot.label[f] ?? f}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {years.map((year) => (
                  <tr key={year} className="even:bg-gray-100">
                    <td className="border px-4 py-2">{year}</td>
                    {fields.map((f) => {
                      const areaIndex = data.dimension.Alue.category.index[area];
                      const fieldIndex = data.dimension.Tiedot.category.index[f];
                      const yearIndex = data.dimension.Vuosi.category.index[year];
                      const valueIndex =
                        areaIndex * data.size[1] * data.size[2] +
                        fieldIndex * data.size[2] +
                        yearIndex;
                      const value = data.value[valueIndex];
                      return (
                        <td key={f} className="border px-4 py-2 text-center">
                          {value !== null ? value : "-"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Table;
