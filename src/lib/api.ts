// import axios from "axios";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// export const api = axios.create({
//   baseURL: API_URL,
//   withCredentials: true,
// });

// export interface User {
//   _id: string;
//   name: string;
//   email: string;
//   avatar?: string;
//   createdAt: string;
// }

// export interface Memory {
//   _id: string;
//   title: string;
//   body: string;
//   place: string;
//   date: string;
//   category: "love" | "café" | "music" | "wander" | "frame" | "happy" | "sad" | "depressed" | "confused" | "grateful" | "anxious";
//   lat: number;
//   lng: number;
//   imageUrl?: string;
//   images?: { url: string; publicId: string; deliveryType: string }[];
//   userId: string;
//   createdAt: string;
// }

// // Auth
// export const authApi = {
//   signup: (data: { name: string; email: string; password: string }) =>
//     api.post<{ user: User }>("/auth/signup", data),

//   login: (data: { email: string; password: string }) =>
//     api.post<{ user: User }>("/auth/login", data),

//   me: () => api.get<User>("/auth/me"),
//   // In authApi, add:
// uploadAvatar: (file: File) => {
//   const fd = new FormData();
//   fd.append("avatar", file);
//   return api.post<{ avatar: string }>("/auth/avatar", fd, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });
// },
//   logout: () => api.post("/auth/logout"),
// };

// // Memories
// export const memoriesApi = {
//   getAll: () => api.get<Memory[]>("/memories"),

//   create: (data: FormData) =>
//     api.post<Memory>("/memories", data, {
//       headers: { "Content-Type": "multipart/form-data" },
//     }),

//   share: (id: string) => api.post<{ shareToken: string }>(`/memories/${id}/share`),

//   delete: (id: string) => api.delete(`/memories/${id}`),

//   update: (id: string, data: Partial<Memory>) =>
//     api.patch<Memory>(`/memories/${id}`, data),
// };

// export const pushApi = {
//   getVapidKey: () => api.get<{ publicKey: string }>("/auth/vapid-key"),
//   subscribe: (subscription: PushSubscription) =>
//     api.post("/auth/push-subscribe", { subscription }),
// };


import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  avatarPublicId?: string;
  createdAt: string;
}

export interface Memory {
  _id: string;
  title: string;
  body: string;
  place: string;
  date: string;
  category: "love" | "café" | "music" | "wander" | "frame" | "happy" | "sad" | "depressed" | "confused" | "grateful" | "anxious";
  lat: number;
  lng: number;
  imageUrl?: string;
  images?: { url: string; publicId: string; deliveryType: string }[];
  userId: string;
  createdAt: string;
  isPublic?: boolean;
}

// Auth
export const authApi = {
  signup: (data: { name: string; email: string; password: string }) =>
    api.post<{ user: User }>("/auth/signup", data),

  login: (data: { email: string; password: string }) =>
    api.post<{ user: User }>("/auth/login", data),

  me: () => api.get<User>("/auth/me"),

  logout: () => api.post("/auth/logout"),

  uploadAvatar: (file: File) => {
    const fd = new FormData();
    fd.append("avatar", file);
    return api.post<{ avatar: string }>("/auth/avatar", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

// Memories
export const memoriesApi = {
  getAll: () => api.get<Memory[]>("/memories"),

  getGlobalAuth: () => api.get<Memory[]>("/memories/global-auth"),

  // No auth needed — used on landing page
  getGlobalPublic: () => api.get<Memory[]>("/memories/global"),

  create: (data: FormData) =>
    api.post<Memory>("/memories", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  share: (id: string) => api.post<{ shareToken: string }>(`/memories/${id}/share`),

  delete: (id: string) => api.delete(`/memories/${id}`),

  update: (id: string, data: Partial<Memory>) =>
    api.patch<Memory>(`/memories/${id}`, data),
};

export const pushApi = {
  getVapidKey: () => api.get<{ publicKey: string }>("/auth/vapid-key"),
  subscribe: (subscription: PushSubscription) =>
    api.post("/auth/push-subscribe", { subscription }),
};