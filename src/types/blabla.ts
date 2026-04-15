export interface Blabla {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export type CreateBlablaDto = Omit<Blabla, "id" | "createdAt">;
