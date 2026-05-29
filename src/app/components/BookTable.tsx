import { Edit2, Trash2, ChevronUp, ChevronDown, ChevronsUpDown, BookOpen } from "lucide-react";
import { Book, SortKey, SortDir } from "../../types/book"; 
import { CategoryBadge, StatusBadge } from "./Badges";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BookTableProps {
  data: Book[];
  sortKey: SortKey | null;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
  // Kita tambahkan dua props ini dari Dashboard untuk mendeteksi jenis empty state
  filterCategory: string;
  filterStatus: string;
}

function SortIcon({ dir }: { dir: SortDir }) {
  if (!dir) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-300" />;
  if (dir === "asc") return <ChevronUp className="w-3.5 h-3.5 text-indigo-500" />;
  return <ChevronDown className="w-3.5 h-3.5 text-indigo-500" />;
}

export function BookTable({ 
  data, 
  sortKey, 
  sortDir, 
  onSort, 
  onEdit, 
  onDelete,
  filterCategory,
  filterStatus 
}: BookTableProps) {
  
  const ThCell = ({ label, sKey, className = "" }: { label: string; sKey?: SortKey; className?: string }) => (
    <th
      className={`px-4 py-3 text-left text-xs text-gray-500 uppercase tracking-wider whitespace-nowrap select-none font-semibold ${
        sKey ? "cursor-pointer hover:text-gray-700 group" : ""
      } ${className}`}
      onClick={() => sKey && onSort(sKey)}
    >
      <div className="flex items-center gap-1.5">
        {label}
        {sKey && <SortIcon dir={sortKey === sKey ? sortDir : null} />}
      </div>
    </th>
  );

  // ─── DYNAMIC EMPTY STATE LOGIC ───
  if (data.length === 0) {
    let mainMessage = "No books found";
    let subMessage = "Try adjusting your search or filters";

    // 1. Cek berdasarkan Filter Status yang Aktif
    if (filterStatus === "Available") {
      mainMessage = "Wah, semua buku sedang dipakai";
      subMessage = "Cek kembali nanti atau lihat buku yang sedang dipesan.";
    } else if (filterStatus === "Reserved") {
      mainMessage = "Tidak ada buku yang sedang dipesan";
      subMessage = "Semua antrean booking saat ini sedang kosong.";
    } else if (filterStatus === "Borrowed") {
      mainMessage = "Tidak ada buku yang dipinjam";
      subMessage = "Koleksi library aman dan rapi di dalam rak.";
    }
    // 2. Cek berdasarkan Filter Kategori (Jika status 'All' tapi kategori kosong)
    else if (filterCategory !== "All") {
      mainMessage = "Wah, kategori ini sedang tidak tersedia";
      subMessage = `Belum ada koleksi buku untuk kategori ${filterCategory}.`;
    }

    return (
      <div className="text-center py-16 flex flex-col items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shadow-sm">
          <BookOpen className="w-6 h-6 text-gray-400" />
        </div>
        <div className="space-y-0.5">
          <p className="text-gray-900 text-sm font-semibold tracking-tight">{mainMessage}</p>
          <p className="text-gray-400 text-xs">{subMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50/70 border-b border-gray-100">
            <ThCell label="Cover" className="w-16 pl-5" />
            <ThCell label="Book Title" sKey="title" />
            <ThCell label="Author" sKey="author" />
            <ThCell label="Year" sKey="year" className="hidden md:table-cell" />
            <ThCell label="Category" sKey="category" />
            <ThCell label="Status" sKey="status" />
            <ThCell label="Actions" className="text-right pr-5" />
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50/60 transition-colors group">
              <td className="pl-5 py-3">
                <div className="w-10 h-14 rounded-lg overflow-hidden bg-gray-100 shadow-sm ring-1 ring-gray-100">
                  <ImageWithFallback src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                </div>
              </td>
              <td className="px-4 py-3 max-w-[200px]">
                <p className="text-gray-900 text-sm truncate font-medium">{book.title}</p>
                <p className="text-xs text-gray-400 mt-0.5 truncate font-mono">{book.isbn}</p>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center shrink-0">
                    <span className="text-xs text-gray-600 font-semibold">{book.author.charAt(0)}</span>
                  </div>
                  <span className="text-sm text-gray-700 whitespace-nowrap">{book.author}</span>
                </div>
              </td>
              <td className="px-4 py-3 hidden md:table-cell">
                <span className="text-sm text-gray-500">{book.year}</span>
              </td>
              <td className="px-4 py-3"><CategoryBadge category={book.category} /></td>
              <td className="px-4 py-3"><StatusBadge status={book.status} /></td>
              <td className="px-4 py-3 text-right pr-5">
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => onEdit(book)} className="p-2 hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 rounded-lg transition-colors">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => onDelete(book)} className="p-2 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-lg transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
