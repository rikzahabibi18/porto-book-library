export type Category =
  | "Fiction"
  | "Sci-Fi"
  | "History"
  | "Mystery"
  | "Philosophy"
  | "Self-Help"
  | "Romance"
  | "Poetry";

export type Status = "Available" | "Borrowed" | "Reserved";

export interface Book {
  id: number;
  title: string;
  author: string;
  category: Category;
  status: Status;
  cover: string;
  year: number;
  isbn: string;
}

export type SortDir = "asc" | "desc" | null;
export type SortKey = "title" | "author" | "category" | "status" | "year";