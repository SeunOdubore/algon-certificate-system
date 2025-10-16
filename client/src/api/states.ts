// src/api/states.ts
import API from './client';

export interface State {
  id: number;
  name: string;
  code: string;
}

export interface LocalGovernment {
  id: number;
  name: string;
  code: string;
  isLCDA: boolean;
}

export const getStates = async (): Promise<State[]> => {
  const response = await API.get('/states');
  return response.data;
};

export const getLocalGovernments = async (stateId: number): Promise<LocalGovernment[]> => {
  const response = await API.get(`/states/${stateId}/local-governments`);
  return response.data;
};