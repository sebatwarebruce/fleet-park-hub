export default function EntityForm({ fields, values, errors, loading, submitLabel, onChange, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      {fields.map((field) => (
        <label key={field.name} className={field.wide ? "md:col-span-2" : ""}>
          <span className="mb-1 block text-sm font-bold text-ink">{field.label}</span>
          {field.type === "select" ? (
            <select className="input" value={values[field.name] || ""} onChange={(event) => onChange(field.name, event.target.value)}>
              <option value="">Select {field.label}</option>
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          ) : (
            <input className="input" type={field.type || "text"} value={values[field.name] || ""} onChange={(event) => onChange(field.name, event.target.value)} placeholder={field.placeholder} />
          )}
          {errors[field.name] && <span className="mt-1 block text-xs font-bold text-red-600">{errors[field.name]}</span>}
        </label>
      ))}
      <div className="flex flex-wrap gap-3 md:col-span-2">
        <button type="submit" disabled={loading} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-bold text-zinc-700 hover:border-zinc-300">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
