import * as React from 'react';
import { Check, X } from 'lucide-react';

export interface ComparisonItem {
  label: string;
  left: string | boolean;
  right: string | boolean;
}

export interface ComparisonProps {
  leftTitle: string;
  rightTitle: string;
  items: ComparisonItem[];
}

function renderCell(value: string | boolean) {
  if (value === true)
    return <Check className="h-4 w-4 text-emerald-600" />;
  if (value === false) return <X className="h-4 w-4 text-red-500" />;
  return <span>{value}</span>;
}

export function Comparison({ leftTitle, rightTitle, items }: ComparisonProps) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border">
      <table className="w-full">
        <thead className="bg-muted">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold"></th>
            <th className="px-4 py-3 text-left text-sm font-semibold">
              {leftTitle}
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold">
              {rightTitle}
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i} className="border-t">
              <td className="px-4 py-3 text-sm font-medium">{item.label}</td>
              <td className="px-4 py-3 text-sm">{renderCell(item.left)}</td>
              <td className="px-4 py-3 text-sm">{renderCell(item.right)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
