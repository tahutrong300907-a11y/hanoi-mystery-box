'use client';

import type { ReactNode } from 'react';
import { Plus, Search } from 'lucide-react';

interface AdminTableShellProps {
  title: string;
  subtitle?: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  addLabel?: string;
  onAdd?: () => void;
  extraControls?: ReactNode;
  columns: string[];
  hasActionColumn?: boolean;
  isEmpty: boolean;
  emptyMessage: string;
  children: ReactNode;
}

export function AdminTableShell({
  title,
  subtitle,
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Tìm kiếm...',
  addLabel,
  onAdd,
  extraControls,
  columns,
  hasActionColumn = true,
  isEmpty,
  emptyMessage,
  children,
}: AdminTableShellProps) {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-charcoal-600">{title}</h1>
          {subtitle && <p className="text-sm text-charcoal-400 mt-1">{subtitle}</p>}
        </div>
        {addLabel && onAdd && (
          <button
            type="button"
            onClick={onAdd}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-deep-red-500 text-white text-sm font-medium hover:bg-deep-red-600 transition-colors"
          >
            <Plus className="h-4 w-4" />
            {addLabel}
          </button>
        )}
      </div>

      {(onSearchChange || extraControls) && (
        <div className="flex flex-wrap items-center gap-3 mb-5">
          {onSearchChange && (
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery || ''}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm text-charcoal-600 focus:outline-none focus:ring-2 focus:ring-deep-red-200 bg-white"
              />
            </div>
          )}
          {extraControls}
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {columns.map((col) => (
                <th
                  key={col}
                  className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
              {hasActionColumn && (
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  Hành động
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isEmpty ? (
              <tr>
                <td
                  colSpan={columns.length + (hasActionColumn ? 1 : 0)}
                  className="px-4 py-12 text-center text-gray-400 text-sm"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              children
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
