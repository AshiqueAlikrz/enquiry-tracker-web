// Written by hand to match the API's response. Change both together.
export type KnowledgeEntry = { id: number; title: string; content: string };
export type NewKnowledgeEntry = Omit<KnowledgeEntry, "id">;
