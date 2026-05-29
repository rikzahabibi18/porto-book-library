import { Category, Status } from "../../types/book";
import { CATEGORY_STYLES, STATUS_STYLES } from "../../constants/bookData";

export function CategoryBadge({ category }: { category: Category }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ring-1 ring-inset ${CATEGORY_STYLES[category]}`}
      style={{ fontWeight: 500 }}
    >
      {category}
    </span>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const s = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs ring-1 ring-inset ${s.badge}`}
      style={{ fontWeight: 500 }}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  );
}