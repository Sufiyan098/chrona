export class DesktopService {
  minimizeToTray() {
    console.log("Minimize to tray");
  }
  showNotification(title: string, body: string) {
    console.log(title, body);
  }
  checkForUpdates() {
    console.log("Checking for updates...");
  }
}

export const desktopService = new DesktopService();