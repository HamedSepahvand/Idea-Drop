import { api } from "#/lib/axios";
import type { IdeaType } from "#/types";

export const fetchIdeas = async (limit?: number): Promise<IdeaType[]> => {
  const res = await api.get(`/ideas/`, {
    params: limit ? { _limit: limit } : {},
  });

  return res.data;
};

export const fetchIdea = async (ideaId: string): Promise<IdeaType> => {
  const res = await api.get(`/ideas/${ideaId}`);

  return res.data;
};

export const createIdea = async (newIdea: {
  title: string;
  summary: string;
  description: string;
  tags: string[];
}): Promise<IdeaType> => {
  const res = await api.post("/ideas", {
    ...newIdea,
    createdAt: new Date().toISOString(),
  });

  return res.data;
};

export const deleteIdea = async (ideaID: string): Promise<void> => {
  await api.delete(`/ideas/${ideaID}`);
};

export const updateIdea = async (
  ideaId: string,
  updatedData: {
    title: string;
    summary: string;
    description: string;
    tags: string[];
    createdAt: string;
    editedAt: string;
  },
): Promise<IdeaType> => {
  const res = await api.put(`/ideas/${ideaId}`, updatedData);
  return res.data;
};
