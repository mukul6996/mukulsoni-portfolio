import axios from "axios";

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
  errors?: string[];
}

const api = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export async function submitContactForm(
  data: ContactFormData,
): Promise<ContactApiResponse> {
  const { data: response } = await api.post<ContactApiResponse>(
    "/api/contact",
    data,
  );
  return response;
}
