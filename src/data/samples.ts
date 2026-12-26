import type { SampleDoc } from '../types';
import generated from './samples.generated.json';

/** Redacted, watermarked image previews with EVERY page included. Created from client-approved documents; names and identifying details are concealed. */
export const samples = generated as SampleDoc[];
export const docTypes = ['Petition Letters', 'Proposed Endeavor Statements', 'Personal Statements', 'Expert Opinions', 'Recommendation Letters', 'Business Plans', 'RFE Documentation'] as const;
export const visaTags = Array.from(new Set(samples.map((s) => s.visa).filter(Boolean) as string[])).sort();
export const totalPages = samples.reduce((n, s) => n + s.pages.length, 0);
