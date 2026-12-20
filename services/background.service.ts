export class BackgroundService {
  start() {
    console.log("Background service started");
  }
  stop() {
    console.log("Background service stopped");
  }
  restart() {
    this.stop();
    this.start();
  }
}

export const backgroundService = new BackgroundService();