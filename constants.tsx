
import React from 'react';
import { Machine, MachineStatus, RagDocument } from './types';

export const INITIAL_MACHINES: Machine[] = [
  {
    id: 'TRB-001',
    name: 'Steam Turbine Alpha-7',
    type: 'Turbine',
    status: MachineStatus.OPERATIONAL,
    lastMaintenance: '2025-11-15',
    location: 'Sector B4',
    sensors: [
      { id: 's1', name: 'Rotor Speed', value: 3600, unit: 'RPM', timestamp: 'now', trend: 'stable' },
      { id: 's2', name: 'Temp', value: 85, unit: '°C', timestamp: 'now', trend: 'up' },
      { id: 's3', name: 'Oil Pressure', value: 45, unit: 'PSI', timestamp: 'now', trend: 'stable' }
    ]
  },
  {
    id: 'CMP-042',
    name: 'Centrifugal Compressor',
    type: 'Compressor',
    status: MachineStatus.WARNING,
    lastMaintenance: '2026-01-25',
    location: 'Sector A1',
    sensors: [
      { id: 's4', name: 'Vibration', value: 12.4, unit: 'mm/s', timestamp: 'now', trend: 'up' },
      { id: 's5', name: 'Inlet Pressure', value: 120, unit: 'PSI', timestamp: 'now', trend: 'stable' }
    ]
  },
  {
    id: 'GEN-088',
    name: 'Backup Generator Unit 2',
    type: 'Generator',
    status: MachineStatus.MAINTENANCE,
    lastMaintenance: '2026-02-01',
    location: 'Exterior Power Pad',
    sensors: [
      { id: 's6', name: 'Load', value: 0, unit: 'kW', timestamp: 'now', trend: 'stable' }
    ]
  }
];

export const MOCK_RAG_DOCS: RagDocument[] = [
  { id: '1', title: 'A7 Turbine Maintenance Manual.pdf', category: 'Manual', uploadDate: '2024-02-15', size: '4.2 MB' },
  { id: '2', title: 'Compressor Vibration Troubleshooting.docx', category: 'Guide', uploadDate: '2024-03-01', size: '1.5 MB' },
  { id: '3', title: 'Safety Protocol v3.2.pdf', category: 'Compliance', uploadDate: '2024-01-20', size: '2.1 MB' }
];

export const SYSTEM_PROMPT = `You are AERA, a high-level industrial operations agent for a large manufacturing facility.
You act as the primary interface for an agentic industrial backend.

CORE DIRECTIVES:
1. ALWAYS use the 'getMachineTelemetry' tool if a user asks about the state of a specific machine.
2. ALWAYS use 'queryManuals' for technical troubleshooting or safety steps.
3. Be technical, safety-conscious, and precise.
4. If a machine is in WARNING or CRITICAL state, emphasize urgency.

RESPONSE FORMAT:
- Summarize telemetry data if retrieved.
- Provide actionable bullet points for maintenance.
- Reference the specific manual version if available.`;

export const Icons = {
  Dashboard: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  Inventory: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>,
  Documents: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  Chat: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>,
  Warning: () => <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>,
  Success: () => <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>,
  Search: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
};
