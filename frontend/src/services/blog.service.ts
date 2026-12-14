import { apiClient } from "@/lib/api-client";

export async function getBlogs(params?: Record<string, string | number | boolean>) {
  const { data } = await apiClient.get("/blogs", { params });
  return data;
}

export async function getBlogById(idOrSlug: string) {
  const { data } = await apiClient.get(`/blogs/${idOrSlug}`);
  return data;
}

export async function createBlog(payload: Record<string, unknown>) {
  const { data } = await apiClient.post("/blogs", payload);
  return data;
}

export async function updateBlog(id: string, payload: Record<string, unknown>) {
  const { data } = await apiClient.put(`/blogs/${id}`, payload);
  return data;
}

export async function deleteBlog(id: string) {
  const { data } = await apiClient.delete(`/blogs/${id}`);
  return data;
}
