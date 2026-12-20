export interface TrackedActivity {
  appName: string;
  windowTitle: string;
  url?: string;
  projectId?: string;
  startedAt: Date;
  endedAt?: Date;
}

export class TrackingService {
  start(activity: TrackedActivity) {
    console.log("Tracking started:", activity);
  }

  stop(activity: TrackedActivity) {
    console.log("Tracking stopped:", activity);
  }
}

export const trackingService = new TrackingService();