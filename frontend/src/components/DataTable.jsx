import { Pencil, Trash2 } from "lucide-react";

export default function DataTable({ columns, rows, onEdit, onDelete }) {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/80 text-xs uppercase text-zinc-500">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 font-black">{column.label}</th>
              ))}
              <th className="px-4 py-3 font-black">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {rows.map((row) => (
              <tr key={row._id} className="bg-white/40 hover:bg-white/70">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 text-zinc-700">{column.render ? column.render(row) : row[column.key]}</td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {onEdit && (
                      <button onClick={() => onEdit(row)} className="rounded-xl bg-zinc-100 p-2 text-zinc-700 hover:bg-accent hover:text-white" aria-label="Edit">
                        <Pencil className="h-4 w-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button onClick={() => onDelete(row)} className="rounded-xl bg-red-50 p-2 text-red-700 hover:bg-red-600 hover:text-white" aria-label="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="p-6 text-center text-sm text-zinc-500">No records yet.</p>}
      </div>
    </div>
  );
}
