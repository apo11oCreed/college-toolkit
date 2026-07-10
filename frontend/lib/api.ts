const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// ---------------------------------------------------------------------------
// Types — mirror the backend Pydantic Read schemas
// ---------------------------------------------------------------------------

export interface College {
  id: number;
  name: string;
  location: string | null;
  type: string | null;
  enrollment: number | null;
  acceptance_rate: number | null;
  avg_cost: number | null;
  scorecard_id: string | null;
}

export interface CollegeCreate {
  name: string;
  location?: string | null;
  type?: string | null;
  enrollment?: number | null;
  acceptance_rate?: number | null;
  avg_cost?: number | null;
  scorecard_id?: string | null;
}

export type CollegeUpdate = Partial<CollegeCreate>;

export interface Event {
  id: number;
  college_id: number;
  title: string;
  type: string | null;
  date: string | null;  // ISO date string
  url: string | null;
}

export type EventCreate = Omit<Event, "id" | "college_id">;
export type EventUpdate = Partial<EventCreate>;

export interface Faculty {
  id: number;
  college_id: number;
  name: string;
  title: string | null;
  dept: string | null;
  email: string | null;
  phone: string | null;
}

export type FacultyCreate = Omit<Faculty, "id" | "college_id">;
export type FacultyUpdate = Partial<FacultyCreate>;

export interface Social {
  id: number;
  college_id: number;
  platform: string;
  url: string;
}

export type SocialCreate = Omit<Social, "id" | "college_id">;
export type SocialUpdate = Partial<SocialCreate>;

// ---------------------------------------------------------------------------
// Core fetch wrapper
// ---------------------------------------------------------------------------

async function api<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  if (res.status === 204) return undefined as T;

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API ${res.status}: ${body}`);
  }

  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Colleges
// ---------------------------------------------------------------------------

export const getColleges = () =>
  api<College[]>("/colleges/");

export const getCollege = (id: number) =>
  api<College>(`/colleges/${id}`);

export const searchColleges = (q: string, limit = 10) =>
  api<College[]>(`/colleges/search?q=${encodeURIComponent(q)}&limit=${limit}`);

export const createCollege = (data: CollegeCreate) =>
  api<College>("/colleges/", { method: "POST", body: JSON.stringify(data) });

export const updateCollege = (id: number, data: CollegeUpdate) =>
  api<College>(`/colleges/${id}`, { method: "PATCH", body: JSON.stringify(data) });

export const deleteCollege = (id: number) =>
  api<void>(`/colleges/${id}`, { method: "DELETE" });

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export const getEvents = (collegeId: number) =>
  api<Event[]>(`/colleges/${collegeId}/events/`);

export const createEvent = (collegeId: number, data: EventCreate) =>
  api<Event>(`/colleges/${collegeId}/events/`, { method: "POST", body: JSON.stringify(data) });

export const updateEvent = (collegeId: number, eventId: number, data: EventUpdate) =>
  api<Event>(`/colleges/${collegeId}/events/${eventId}`, { method: "PATCH", body: JSON.stringify(data) });

export const deleteEvent = (collegeId: number, eventId: number) =>
  api<void>(`/colleges/${collegeId}/events/${eventId}`, { method: "DELETE" });

// ---------------------------------------------------------------------------
// Faculty
// ---------------------------------------------------------------------------

export const getFaculty = (collegeId: number) =>
  api<Faculty[]>(`/colleges/${collegeId}/faculty/`);

export const createFaculty = (collegeId: number, data: FacultyCreate) =>
  api<Faculty>(`/colleges/${collegeId}/faculty/`, { method: "POST", body: JSON.stringify(data) });

export const updateFaculty = (collegeId: number, facultyId: number, data: FacultyUpdate) =>
  api<Faculty>(`/colleges/${collegeId}/faculty/${facultyId}`, { method: "PATCH", body: JSON.stringify(data) });

export const deleteFaculty = (collegeId: number, facultyId: number) =>
  api<void>(`/colleges/${collegeId}/faculty/${facultyId}`, { method: "DELETE" });

// ---------------------------------------------------------------------------
// Socials
// ---------------------------------------------------------------------------

export const getSocials = (collegeId: number) =>
  api<Social[]>(`/colleges/${collegeId}/socials/`);

export const createSocial = (collegeId: number, data: SocialCreate) =>
  api<Social>(`/colleges/${collegeId}/socials/`, { method: "POST", body: JSON.stringify(data) });

export const updateSocial = (collegeId: number, socialId: number, data: SocialUpdate) =>
  api<Social>(`/colleges/${collegeId}/socials/${socialId}`, { method: "PATCH", body: JSON.stringify(data) });

export const deleteSocial = (collegeId: number, socialId: number) =>
  api<void>(`/colleges/${collegeId}/socials/${socialId}`, { method: "DELETE" });
