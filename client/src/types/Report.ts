export interface Report {
  id: string;
  issueType: string;
  description: string;
  contactName: string;
  contactEmail: string;
  status: 'NEW';
  createdAt: number;
  attachmentUrl: string;
}

export interface CreateReportPayload {
  issueType: string;
  description: string;
  contactName: string;
  contactEmail: string;
}
