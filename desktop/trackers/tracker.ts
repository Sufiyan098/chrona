export interface Tracker {
  start(): Promise<void>;
  stop(): Promise<void>;
}