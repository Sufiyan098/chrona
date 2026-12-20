export interface DesktopApp {
  id: string;
  name: string;
  category: string;
  icon?: string;
}

export interface BrowserTab {
  title: string;
  url: string;
  browser: string;
}

export interface WorkspaceContext {
  projectId?: string;
  activeApp: string;
  activeWindow: string;
  tabs: BrowserTab[];
}