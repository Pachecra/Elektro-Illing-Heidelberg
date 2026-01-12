export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface ProjectInquiryData {
  serviceType: string;
  propertyType: string;
  timing: string;
  description: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

export enum StepStatus {
  IDLE = 'IDLE',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED'
}