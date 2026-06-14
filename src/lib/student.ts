const KEY = "softsilk_student";

export type Student = { name: string; studentId: string };

export const saveStudent = (s: Student) => {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(s));
};

export const getStudent = (): Student | null => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Student;
  } catch {
    return null;
  }
};

export const clearStudent = () => {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
};
