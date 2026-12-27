export type Fleet = { id: number; name: string; slug: string };
export type BuildInput = { fleetId: number; deviceName: string; kioskUrl: string; acknowledged: true };
export type Phase = 'queued' | 'validating' | 'release' | 'download' | 'configure' | 'preload' | 'hardware' | 'verify' | 'compress' | 'complete' | 'failed' | 'cancelled';
export type Job = { id: string; owner: string; userId: number; fleet: Fleet; input: BuildInput; phase: Phase; createdAt: number; updatedAt: number; expiresAt: number; releaseId?: number; releaseCommit?: string; bytes?: number; sha256?: string; error?: string; progress?: { done: number; total: number }; reusedChunks?: number; changedChunks?: number; timings?: Partial<Record<Phase, number>> };
export type PublicJob = Omit<Job, 'owner' | 'userId'>;
export type Session = { id: string; userId: number; username: string; token: string; expiresAt: number };
