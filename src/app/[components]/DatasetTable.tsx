// src/app/[components]/DatasetTable.tsx
"use client";
import Table from './Table';
import Header from './Header';
import rawData from '../json/data.json';
import { Dataset } from '@/app/types/dataset';

interface DatasetTableProps {
  title: string;
  fields: string[];
  fieldLabels?: Record<string, string>;
}

// Wrapper-komponentti
export default function DatasetTable({ title, fields, fieldLabels }: DatasetTableProps) {
  // Muunnos Dataset-tyyppiin TypeScriptille
  const data: Dataset = {
    ...rawData,
    dimension: {
      Alue: {
        ...rawData.dimension.Alue,
        label: rawData.dimension.Alue.category.label,
      },
      Tiedot: {
        ...rawData.dimension.Tiedot,
        label: rawData.dimension.Tiedot.category.label as Record<string, string>,
      },
      Vuosi: {
        ...rawData.dimension.Vuosi,
      },
    },
  };

  return (
    <div>
      <Header />
      <main className="p-8">
        <Table title={title} data={data} fields={fields} fieldLabels={fieldLabels} />
      </main>
    </div>
  );
}
