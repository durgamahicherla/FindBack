export type ReportType = 'LOST' | 'FOUND';
export type ReportStatus = 'OPEN' | 'CLAIMED' | 'RESOLVED';

export interface Report {
  id: number;
  title: string;
  description: string;
  type: ReportType;
  category: string;
  location: string;
  contactName: string;
  contactEmail: string;
  imageUrl?: string | null;
  incidentDate: string;
  status: ReportStatus;
  createdAt: string;
}

export interface ReportRequest {
  title: string;
  description: string;
  type: ReportType;
  category: string;
  location: string;
  contactName: string;
  contactEmail: string;
  imageUrl?: string;
  incidentDate: string;
}
