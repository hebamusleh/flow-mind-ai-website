import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const DATA_DIR = join(process.cwd(), 'data');
const FILE_PATH = join(DATA_DIR, 'waitlist.json');

export interface WaitlistEntry {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  joinedAt: string;
  position: number;
}

function readWaitlist(): WaitlistEntry[] {
  if (!existsSync(FILE_PATH)) return [];
  try {
    return JSON.parse(readFileSync(FILE_PATH, 'utf-8'));
  } catch {
    return [];
  }
}

function writeWaitlist(entries: WaitlistEntry[]): void {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(FILE_PATH, JSON.stringify(entries, null, 2));
}

export function addToWaitlist(data: {
  name: string;
  email: string;
  company: string;
  teamSize: string;
}): number {
  const entries = readWaitlist();

  if (entries.some(e => e.email.toLowerCase() === data.email.toLowerCase())) {
    throw new Error('DUPLICATE');
  }

  const position = entries.length + 1;
  entries.push({ ...data, joinedAt: new Date().toISOString(), position });
  writeWaitlist(entries);
  return position;
}

export function getWaitlistCount(): number {
  return readWaitlist().length;
}
