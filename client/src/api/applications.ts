// src/api/applications.ts
import API from './client';

export interface ApplicationData {
  stateId: string;
  localGovId: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  village: string;
  landmarks: string;
  otherInfo?: string;
  traditionalRulerDoc: File;
}

export interface VerifyResponse {
  valid: boolean;
  data?: {
    fullName: string;
    village: string;
    localGovernment: string;
    state: string;
    issueDate: string;
  };
  error?: string;
}

export const submitApplication = async (formData: FormData): Promise<void> => {
  await API.post('/apply', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const verifyCertificate = async (controlNumber: string): Promise<VerifyResponse> => {
  const response = await API.get(`/verify/${controlNumber}`);
  return response.data;
};