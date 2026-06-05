'use client';

import { useState, useEffect } from 'react';
import { Database, Table, ChevronRight, RefreshCw, Loader2 } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';

const TABLES = ['profiles', 'projects', 'files', 'messages', 'comments', 'visitors', 'activity_logs', 'ai_connections'];

export default function DatabaseView() {
  const [selectedTable, setSelectedTable] = useState<string>('projects');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedTable) fetchTable(selectedTable);
  }, [selectedTable]);

  const fetchTable = async (table: string) => {
    setLoading(true);
    setError('');
    try {
      const rows = await adminApi.get(`/api/admin/${table}`);
      setData(rows);
      setColumns(rows && rows.length > 0 ? Object.keys(rows[0]) : []);
      setCount(rows?.length || 0);
    } catch {
      setData([]);
      setColumns([]);
      setCount(0);
      setError('Could not load table data');
    }
    setLoading(false);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formatValue = (value: any) => {
    if (value === null || value === undefined) return <span className="text-gray-600">NULL</span>;
    if (typeof value === 'object') return <span className="text-xs font-mono">{JSON.stringify(value).slice(0, 60)}</span>;
    if (typeof value === 'boolean') return <span className={value ? 'text-emerald' : 'text-red-400'}>{String(value)}</span>;
    return String(value);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Database size={24} className="text-gold" />
          <h1 className="text-2xl font-display font-bold gold-text">Database Explorer</h1>
        </div>
        <button onClick={() => fetchTable(selectedTable)} className="btn-secondary text-sm flex items-center gap-2">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        <div className="lg:w-56 shrink-0">
          <div className="glass-card p-3">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 px-2">Tables</p>
            <div className="space-y-1">
              {TABLES.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTable(t)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedTable === t
                      ? 'text-gold bg-gold/10 border border-gold/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Table size={14} />
                  {t}
                  {selectedTable === t && <ChevronRight size={14} className="ml-auto text-gold" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-display font-semibold text-white">{selectedTable}</h2>
                <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">{count} rows</span>
              </div>
              {loading && <Loader2 size={16} className="animate-spin text-gold" />}
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 size={24} className="animate-spin text-gold" />
              </div>
            ) : error ? (
              <div className="text-center py-16 text-gray-500">
                <Database size={40} className="mx-auto mb-3 text-gray-600" />
                <p>{error}</p>
              </div>
            ) : data.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <Database size={40} className="mx-auto mb-3 text-gray-600" />
                <p>No data in this table</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gold/10">
                      {columns.map((col) => (
                        <th key={col} className="text-left p-2 text-xs font-medium text-gold uppercase tracking-wider whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row, i) => (
                      <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        {columns.map((col) => (
                          <td key={col} className="p-2 text-gray-300 text-xs max-w-[200px] truncate">
                            {formatValue(row[col])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
