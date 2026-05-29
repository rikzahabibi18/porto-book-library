import { useState, useEffect, useMemo } from "react";
import { supabase } from "../lib/supabase";
import { Book, Category, Status, SortKey, SortDir } from "../types/book";

export function useBookLibrary() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Search & Filter States
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<Category | "All">("All");
  const [filterStatus, setFilterStatus] = useState<Status | "All">("All");
  
  // Sort & View States
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>(null);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  // Pagination States
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 10;

  // --- 1. FETCH DATA (Ambil semua data mentah dari Supabase) ---
  const fetchBooks = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('id', { ascending: false });

      if (error) throw error;
      if (data) setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // --- 2. LOGIC FILTERING & SORTING (LOKAL) ---
  // Kita proses filter di sini secara menyeluruh sebelum dipotong pagination
  const allFilteredData = useMemo(() => {
    let result = [...books];

    // Filter berdasarkan Search
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(b => 
        b.title.toLowerCase().includes(q) || 
        b.author.toLowerCase().includes(q) ||
        b.isbn?.toLowerCase().includes(q)
      );
    }

    // Filter berdasarkan Category
    if (filterCategory !== "All") {
      result = result.filter(b => b.category === filterCategory);
    }

    // Filter berdasarkan Status
    if (filterStatus !== "All") {
      result = result.filter(b => b.status === filterStatus);
    }

    // Sorting Logic
    if (sortKey && sortDir) {
      result.sort((a, b) => {
        const av = String(a[sortKey]).toLowerCase();
        const bv = String(b[sortKey]).toLowerCase();
        if (av < bv) return sortDir === "asc" ? -1 : 1;
        if (av > bv) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [books, search, filterCategory, filterStatus, sortKey, sortDir]);

  // --- 3. PAGINATION LOGIC (Memotong hasil filter) ---
  const paginatedData = useMemo(() => {
    const from = currentPage * pageSize;
    const to = from + pageSize;
    return allFilteredData.slice(from, to);
  }, [allFilteredData, currentPage]);

  // Total count diambil dari data yang sudah difilter (penting buat pagination bar)
  const totalCount = allFilteredData.length;

  // Reset ke halaman pertama jika filter berubah biar nggak "lost" di page tinggi
  useEffect(() => {
    setCurrentPage(0);
  }, [search, filterCategory, filterStatus]);

  // --- 4. HANDLERS ---
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      if (sortDir === "asc") setSortDir("desc");
      else if (sortDir === "desc") { setSortKey(null); setSortDir(null); }
      else setSortDir("asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const handleAdd = async (data: Omit<Book, "id" | "cover">) => {
    const { error } = await supabase.from('books').insert([{ ...data, cover: "https://images.unsplash.com/photo-1543005139-76408fb2d761?w=200" }]);
    if (!error) fetchBooks();
  };

  const handleEdit = async (id: number, data: Omit<Book, "id" | "cover">) => {
    const { error } = await supabase.from('books').update(data).eq('id', id);
    if (!error) fetchBooks();
  };

  const handleDelete = async (id: number) => {
    const { error } = await supabase.from('books').delete().eq('id', id);
    if (!error) fetchBooks();
  };

  return {
    // Return filtered & paginated data
    books: paginatedData, 
    filtered: paginatedData, // Alias biar Dashboard lo nggak error
    isLoading,
    search, setSearch,
    filterCategory, setFilterCategory,
    filterStatus, setFilterStatus,
    sortKey, sortDir, handleSort,
    viewMode, setViewMode,
    currentPage, setCurrentPage, 
    totalCount, // Total data setelah difilter
    pageSize,
    stats: {
      total: books.length,
      available: books.filter(b => b.status === "Available").length,
      borrowed: books.filter(b => b.status === "Borrowed").length,
      reserved: books.filter(b => b.status === "Reserved").length,
    },
    handleAdd, handleEdit, handleDelete
  };
}
