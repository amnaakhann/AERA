
export enum MachineStatus {
  OPERATIONAL = 'OPERATIONAL',
  WARNING = 'WARNING',
  CRITICAL = 'CRITICAL',
  MAINTENANCE = 'MAINTENANCE'
}

export interface SensorData {
  id: string;
  name: string;
  value: number;
  unit: string;
  timestamp: string | Date; // 'now' or ISO string
  trend: 'up' | 'down' | 'stable';
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  status: MachineStatus;
  lastMaintenance: string;
  sensors: SensorData[];
  location: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  id: string;
  timestamp: Date;
  isThinking?: boolean;
}

export interface RagDocument {
  id: string;
  title: string;
  category: string;
  uploadDate: string;
  size: string;
}
