import { useCallback, useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import DataTable from "../components/DataTable.jsx";
import EntityForm from "../components/EntityForm.jsx";
import Modal from "../components/Modal.jsx";
import { useToast } from "../context/ToastContext.jsx";
import api from "../services/api.js";
import { validateRequired } from "../utils/validators.js";

function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }
  return (
    <div className="flex items-center justify-center gap-2">
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1} className="rounded-xl p-2 text-zinc-600 hover:bg-white/80 disabled:opacity-30">
        <ChevronLeft className="h-5 w-5" />
      </button>
      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className="px-2 text-sm text-zinc-400">...</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`min-w-[2.25rem] rounded-xl px-3 py-2 text-sm font-bold ${
              p === page ? "bg-accent text-white shadow-glass" : "text-zinc-600 hover:bg-white/80"
            }`}
          >
            {p}
          </button>
        )
      )}
      <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages} className="rounded-xl p-2 text-zinc-600 hover:bg-white/80 disabled:opacity-30">
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

export default function ManagementPage({ config }) {
  const { search } = useOutletContext();
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [values, setValues] = useState(config.initialValues);
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [lookups, setLookups] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const { addToast } = useToast();

  const fields = useMemo(() => config.fields(lookups), [config, lookups]);

  const filteredRows = useMemo(() => {
    if (!search.trim()) return rows;
    const term = search.toLowerCase();
    return rows.filter((row) =>
      config.columns.some((col) => {
        const value = col.render ? col.render(row) : row[col.key];
        return value != null && String(value).toLowerCase().includes(term);
      })
    );
  }, [rows, search, config]);

  const loadRows = useCallback(async (p) => {
    const response = await api.get(`${config.endpoint}?page=${p}&limit=10`);
    setRows(response.data.data);
    setTotalPages(response.data.pagination.totalPages);
  }, [config.endpoint]);

  useEffect(() => {
    Promise.all((config.lookups || []).map((lookup) =>
      api.get(lookup.endpoint).then((response) => [lookup.key, response.data.data])
    ))
      .then((entries) => setLookups(Object.fromEntries(entries)))
      .catch(() => addToast("warning", "Lookup warning", "Some dropdown values could not be loaded."));
    loadRows(1).catch((error) => addToast("error", "Load failed", error.message || `Could not load ${config.title}.`));
  }, [config]);

  useEffect(() => {
    loadRows(page).catch(() => {});
  }, [page, loadRows]);

  const resetForm = () => {
    setValues(config.initialValues);
    setEditing(null);
    setErrors({});
  };

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const goToPage = (p) => {
    if (p >= 1 && p <= totalPages) setPage(p);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateRequired(values, config.rules);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      addToast("warning", "Check the form", "Fix the highlighted fields before saving.");
      return;
    }
    try {
      setLoading(true);
      if (editing) {
        await api.put(`${config.endpoint}/${editing._id}`, values);
        addToast("success", "Updated", `${config.singular} updated successfully.`);
      } else {
        await api.post(config.endpoint, values);
        addToast("success", "Created", `${config.singular} saved successfully.`);
      }
      resetForm();
      setModalOpen(false);
      await loadRows(page);
    } catch (error) {
      addToast("error", "Save failed", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (row) => {
    try {
      await api.delete(`${config.endpoint}/${row._id}`);
      addToast("success", "Deleted", `${config.singular} removed successfully.`);
      const newTotal = rows.length - 1;
      if (newTotal === 0 && page > 1) setPage(page - 1);
      else await loadRows(page);
    } catch (error) {
      addToast("error", "Delete failed", error.message || "Could not delete record.");
    }
  };

  const handleEdit = (row) => {
    setEditing(row);
    setValues(config.toForm ? config.toForm(row) : row);
    setModalOpen(true);
  };

  return (
    <section className="animate-fadeIn space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-accent">{config.kicker}</p>
          <h1 className="font-display text-3xl font-bold text-ink">{config.title}</h1>
        </div>
        {!config.readonly && (
          <button onClick={openAddModal} className="btn-primary inline-flex items-center gap-2 text-sm">
            <Plus className="h-4 w-4" />
            Add {config.singular}
          </button>
        )}
      </div>
      <DataTable columns={config.columns} rows={filteredRows} onEdit={config.readonly ? null : handleEdit} onDelete={handleDelete} />
      <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
      <Modal open={modalOpen} onClose={() => { resetForm(); setModalOpen(false); }} title={editing ? `Update ${config.singular}` : `Add ${config.singular}`}>
        <EntityForm
          fields={fields}
          values={values}
          errors={errors}
          loading={loading}
          submitLabel={editing ? `Update ${config.singular}` : `Add ${config.singular}`}
          onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
          onSubmit={handleSubmit}
          onCancel={() => { resetForm(); setModalOpen(false); }}
        />
      </Modal>
    </section>
  );
}
