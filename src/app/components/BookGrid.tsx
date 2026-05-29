import { Edit2, Trash2 } from "lucide-react";
import { Book } from "../../types/book";
import { CategoryBadge, StatusBadge } from "./Badges";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BookGridProps {
  data: Book[];
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export function BookGrid({ data, onEdit, onDelete }: BookGridProps) {
  return (
    <div className="p-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {data.map((book) => (
          <div key={book.id} className="group relative bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
            <div className="aspect-[2/3] bg-gray-100 relative overflow-hidden">
              <ImageWithFallback src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onEdit(book)} className="w-7 h-7 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:text-indigo-600 shadow-sm">
                  <Edit2 className="w-3 h-3" />
                </button>
                <button onClick={() => onDelete(book)} className="w-7 h-7 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:text-rose-600 shadow-sm">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="p-2.5">
              <p className="text-gray-900 text-xs truncate font-bold" title={book.title}>{book.title}</p>
              <p className="text-gray-500 text-xs truncate mt-0.5">{book.author}</p>
              <div className="mt-2 flex flex-col gap-1">
                <CategoryBadge category={book.category} />
                <StatusBadge status={book.status} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}