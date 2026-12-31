// Written by hand to match the API's response. Change both together.
export type KnowledgeEntry = { id: number; title: string; content: string };
/** An uploaded PDF. The API stores its text in parts. */
export type KnowledgeFile = { name: string; parts: number };
export type Knowledge = { items: KnowledgeEntry[]; files: KnowledgeFile[] };
export type NewKnowledgeEntry = Omit<KnowledgeEntry, "id">;
