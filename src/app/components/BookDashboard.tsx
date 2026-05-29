import { useState } from "react";
import { 
  Search, Plus, BookMarked, Bell, User, 
  List, LayoutGrid, X, Tag, SlidersHorizontal, ChevronDown,
  ChevronLeft, ChevronRight 
} from "lucide-react";

// Import Custom Hook
import { useBookLibrary } from "../../hooks/useBookLibrary";

// Import Components
import { StatsCards } from "./StatsCards";
import { BookTable } from "./BookTable";
import { BookGrid } from "./BookGrid";
import { BookModal } from "./BookModal";
import { DeleteModal } from "./DeleteModal";

// Import Constants
import { CATEGORIES, STATUSES } from "../../constants/bookData";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";

export function BookDashboard() {
  const {
    search, setSearch,
    filterCategory, setFilterCategory,
    filterStatus, setFilterStatus,
    sortKey, sortDir, handleSort,
    viewMode, setViewMode,
    filtered, stats, isLoading,
    // Ambil state pagination
    currentPage, setCurrentPage, totalCount, pageSize,
    handleAdd, handleEdit, handleDelete
  } = useBookLibrary();

  // UI Local States
  const [showModal, setShowModal] = useState(false);
  const [editBook, setEditBook] = useState<any>(null);
  const [deleteBook, setDeleteBook] = useState<any>(null);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [showStatusFilter, setShowStatusFilter] = useState(false);

  const totalPages = Math.ceil(totalCount / pageSize);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F9FAFB]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
        <p className="mt-4 text-gray-600 font-medium animate-pulse">Loading your library...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans">
      {/* ─── HEADER (Search sudah dipindah dari sini) ─── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
                <BookMarked className="w-4 h-4 text-white" />
              </div>
              <span className="text-gray-900 text-lg hidden sm:block font-bold tracking-tight">
                Book<span className="text-indigo-600">Center</span>
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button className="relative w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-white" />
              </button>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center shadow-sm cursor-pointer">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-gray-900 font-bold text-2xl tracking-tight">Book Library</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and track your digital book collection</p>
        </div>

        <StatsCards stats={stats} />

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mt-8">
          {/* ─── TOOLBAR AREA ─── */}
          <div className="px-5 py-4 border-b border-gray-100 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-gray-900 font-semibold">All Books</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Showing {filtered.length} of {totalCount} filtered books
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Category Filter */}
              <div className="relative">
                <button 
                  onClick={() => { setShowCategoryFilter(!showCategoryFilter); setShowStatusFilter(false); }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all ${
                    filterCategory !== "All" ? "border-indigo-200 bg-indigo-50 text-indigo-700" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>{filterCategory === "All" ? "Category" : filterCategory}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {showCategoryFilter && (
                  <div className="absolute right-0 top-full mt-1.5 w-44 bg-white rounded-xl border border-gray-100 shadow-lg z-20 py-1 overflow-hidden">
                    <button onClick={() => { setFilterCategory("All"); setShowCategoryFilter(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">All Categories</button>
                    {CATEGORIES.map((c) => (
                      <button key={c} onClick={() => { setFilterCategory(c as any); setShowCategoryFilter(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600">{c}</button>
                    ))}
                  </div>
                )}
              </div>

              {/* Status Filter */}
              <div className="relative">
                <button 
                  onClick={() => { setShowStatusFilter(!showStatusFilter); setShowCategoryFilter(false); }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all ${
                    filterStatus !== "All" ? "border-indigo-200 bg-indigo-50 text-indigo-700" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{filterStatus === "All" ? "Status" : filterStatus}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {showStatusFilter && (
                  <div className="absolute right-0 top-full mt-1.5 w-44 bg-white rounded-xl border border-gray-100 shadow-lg z-20 py-1 overflow-hidden">
                    <button onClick={() => { setFilterStatus("All"); setShowStatusFilter(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">All Statuses</button>
                    {STATUSES.map((s) => (
                      <button key={s} onClick={() => { setFilterStatus(s as any); setShowStatusFilter(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600">{s}</button>
                    ))}
                  </div>
                )}
              </div>

              {/* View Toggle */}
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden mr-1">
                <button onClick={() => setViewMode("table")} className={`p-2 transition-colors ${viewMode === "table" ? "bg-indigo-50 text-indigo-600" : "bg-white text-gray-400 hover:bg-gray-50"}`}><List className="w-4 h-4" /></button>
                <button onClick={() => setViewMode("grid")} className={`p-2 transition-colors ${viewMode === "grid" ? "bg-indigo-50 text-indigo-600" : "bg-white text-gray-400 hover:bg-gray-50"}`}><LayoutGrid className="w-4 h-4" /></button>
              </div>

              {/* ─── SEARCH BAR PINDAH KE SINI ─── */}
              <div className="relative min-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search titles, authors..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button 
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Book</span>
              </button>
            </div>
          </div>

          {/* ─── DATA VIEW ─── */}
          {viewMode === "table" ? (
            <BookTable 
              data={filtered} 
              sortKey={sortKey} 
              sortDir={sortDir} 
              onSort={handleSort} 
              onEdit={setEditBook} 
              onDelete={setDeleteBook}
              filterCategory={filterCategory}
              filterStatus={filterStatus}
            />
          ) : (
            <BookGrid data={filtered} onEdit={setEditBook} onDelete={setDeleteBook} />
          )}

          {/* ─── PAGINATION BAR ─── */}
          <div className="px-5 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/50">
            <p className="text-sm text-gray-500">
              Showing page <span className="font-semibold text-gray-700">{currentPage + 1}</span> of{" "}
              <span className="font-semibold text-gray-700">{totalPages || 1}</span> pages ({totalCount} total books)
            </p>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => prev - 1)}
                disabled={currentPage === 0}
                className="flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              
              <button
                onClick={() => setCurrentPage((prev) => prev + 1)}
                disabled={currentPage + 1 >= totalPages}
                className="flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition shadow-sm"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* ─── MODALS ─── */}
      {showModal && (
        <BookModal 
          mode="add" 
          onClose={() => setShowModal(false)} 
          onSave={async (data) => {
            await handleAdd(data);
            setSuccessMessage("Buku baru berhasil ditambahkan!");
            setShowSuccessAlert(true);
          }} 
        />
      )}

      {editBook && (
        <BookModal 
          mode="edit" 
          book={editBook} 
          onClose={() => setEditBook(null)} 
          onSave={async (data) => {
            await handleEdit(editBook.id, data);
            setSuccessMessage("Perubahan buku berhasil disimpan!");
            setShowSuccessAlert(true);
          }} 
        />
      )}

      {deleteBook && (
        <DeleteModal 
          book={deleteBook} 
          onClose={() => setDeleteBook(null)} 
          onConfirm={async () => {
            await handleDelete(deleteBook.id);
            setDeleteBook(null);
          }} 
        />
      )}

      {/* Alert Sukses Universal */}
      <AlertDialog open={showSuccessAlert} onOpenChange={setShowSuccessAlert}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-indigo-600 flex items-center gap-2 font-bold">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <BookMarked className="w-4 h-4 text-green-600" />
              </div>
              Berhasil!
            </AlertDialogTitle>
            <AlertDialogDescription>
              {successMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction 
              className="bg-indigo-600 hover:bg-indigo-700 text-white border-none"
              onClick={() => {
                setShowSuccessAlert(false); 
                setShowModal(false);        
                setEditBook(null);          
              }}
            >
              Lihat Dashboard
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Backdrop overlay */}
      {(showCategoryFilter || showStatusFilter) && (
        <div className="fixed inset-0 z-10" onClick={() => { setShowCategoryFilter(false); setShowStatusFilter(false); }} />
      )}
    </div>
  );
}
