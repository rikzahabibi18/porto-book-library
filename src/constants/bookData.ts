
import { Book, Category, Status } from "../types/book";

export const CATEGORY_STYLES: Record<Category, string> = {
  Fiction: "bg-violet-50 text-violet-700 ring-violet-200",
  "Sci-Fi": "bg-cyan-50 text-cyan-700 ring-cyan-200",
  History: "bg-amber-50 text-amber-700 ring-amber-200",
  Mystery: "bg-slate-100 text-slate-700 ring-slate-200",
  Philosophy: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "Self-Help": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Romance: "bg-pink-50 text-pink-700 ring-pink-200",
  Poetry: "bg-orange-50 text-orange-700 ring-orange-200",
};

export const STATUS_STYLES: Record<Status, { badge: string; dot: string }> = {
  Available: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    dot: "bg-emerald-500",
  },
  Borrowed: {
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    dot: "bg-rose-500",
  },
  Reserved: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
  },
};

export const CATEGORIES: Category[] = [
  "Fiction",
  "Sci-Fi",
  "History",
  "Mystery",
  "Philosophy",
  "Self-Help",
  "Romance",
  "Poetry",
];

export const STATUSES: Status[] = ["Available", "Borrowed", "Reserved"];

export const EMPTY_FORM = {
  title: "",
  author: "",
  category: "Fiction" as Category,
  status: "Available" as Status,
  year: new Date().getFullYear(),
  isbn: "",
};

export const INITIAL_BOOKS: Book[] = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1760696473709-a7da66ee87a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 2020,
    isbn: "978-0-525-55947-4",
  },
  {
    id: 2,
    title: "Project Hail Mary",
    author: "Andy Weir",
    category: "Sci-Fi",
    status: "Borrowed",
    cover: "https://images.unsplash.com/photo-1627308722931-0e6a1214c03e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 2021,
    isbn: "978-0-593-13520-4",
  },
  {
    id: 3,
    title: "Sapiens: A Brief History",
    author: "Yuval Noah Harari",
    category: "History",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1769963121626-7f1885db412c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 2011,
    isbn: "978-0-06-231609-7",
  },
  {
    id: 4,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "Mystery",
    status: "Reserved",
    cover: "https://images.unsplash.com/photo-1603389273264-72194f17817a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 2019,
    isbn: "978-1-250-30169-2",
  },
  {
    id: 5,
    title: "Meditations",
    author: "Marcus Aurelius",
    category: "Philosophy",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1761319115156-d758b22ed57b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 180,
    isbn: "978-0-14-044140-6",
  },
  {
    id: 6,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    status: "Borrowed",
    cover: "https://images.unsplash.com/photo-1598301257942-e6bde1d2149b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 2018,
    isbn: "978-0-7352-1129-2",
  },
  {
    id: 7,
    title: "The Notebook",
    author: "Nicholas Sparks",
    category: "Romance",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1711185901354-73cb6b666c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 1996,
    isbn: "978-0-446-60515-9",
  },
  {
    id: 8,
    title: "Leaves of Grass",
    author: "Walt Whitman",
    category: "Poetry",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1775566532824-6326c9939177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 1855,
    isbn: "978-0-14-042199-6",
  },
  {
    id: 9,
    title: "Dune",
    author: "Frank Herbert",
    category: "Sci-Fi",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1627308722931-0e6a1214c03e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 1965,
    isbn: "978-0-441-17271-9",
  },
  {
    id: 10,
    title: "Gone Girl",
    author: "Gillian Flynn",
    category: "Mystery",
    status: "Borrowed",
    cover: "https://images.unsplash.com/photo-1603389273264-72194f17817a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 2012,
    isbn: "978-0-307-58836-4",
  },
  {
    id: 11,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Self-Help",
    status: "Reserved",
    cover: "https://images.unsplash.com/photo-1598301257942-e6bde1d2149b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 1937,
    isbn: "978-1-58542-433-4",
  },
  {
    id: 12,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1760696473709-a7da66ee87a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    year: 1925,
    isbn: "978-0-7432-7356-5",
  },
];