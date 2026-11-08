export function registerSW(options?: {
  onNeedRefresh?: () => void;
  onOfflineReady?: () => void;
}) {
  void options;
  return async () => {};
}
