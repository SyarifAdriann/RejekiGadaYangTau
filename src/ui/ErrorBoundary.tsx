import { Component, ComponentChildren } from 'preact';
import { exportUserData } from '../data/export-import';
import { Button } from './Button';

interface ErrorBoundaryProps {
  children: ComponentChildren;
  fallback?: (error: Error, reset: () => void) => ComponentChildren;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  isExporting: boolean;
  exportSuccess: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      isExporting: false,
      exportSuccess: false,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: unknown): void {
    console.error('[ErrorBoundary] Terjadi kesalahan tak terduga:', error, errorInfo);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  handleHome = (): void => {
    this.setState({ hasError: false, error: null });
    window.location.hash = '#/';
  };

  handleExportEmergency = async (): Promise<void> => {
    try {
      this.setState({ isExporting: true });
      const data = await exportUserData();
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const now = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cpns-emergency-backup-${now}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      this.setState({ exportSuccess: true });
    } catch (err) {
      console.error('Gagal mengekspor data darurat:', err);
      alert('Gagal mengekspor cadangan darurat. Silakan muat ulang halaman.');
    } finally {
      this.setState({ isExporting: false });
    }
  };

  handleRecoverApp = async (): Promise<void> => {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((r) => r.unregister()));
      }
      window.location.reload();
    } catch {
      window.location.reload();
    }
  };

  render(): ComponentChildren {
    if (this.state.hasError) {
      if (this.props.fallback && this.state.error) {
        return this.props.fallback(this.state.error, () =>
          this.setState({ hasError: false, error: null })
        );
      }

      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6 text-center">
          <div className="card max-w-lg w-full p-8 space-y-6 shadow-xl border border-danger/30 bg-surface">
            <div className="w-16 h-16 rounded-full bg-danger-bg text-danger text-3xl flex items-center justify-center mx-auto">
              ⚠️
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-text">Terjadi Kendala Teknis</h1>
              <p className="text-sm text-muted leading-relaxed">
                Aplikasi mengalami kendala yang tidak terduga. Jangan khawatir, progres dan jawaban
                kamu yang sudah tersimpan di IndexedDB tetap aman.
              </p>
            </div>

            {this.state.error && (
              <div className="p-3 bg-surface-2 border border-border rounded-lg text-left overflow-x-auto text-xs font-mono text-danger">
                {this.state.error.message || String(this.state.error)}
              </div>
            )}

            {this.state.exportSuccess && (
              <div className="p-3 bg-success-bg border border-success/30 text-success text-xs font-semibold rounded-lg">
                ✓ Cadangan darurat berhasil diunduh ke perangkat kamu.
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button variant="primary" onClick={this.handleReload} id="btn-error-reload">
                Muat Ulang Halaman
              </Button>
              <Button
                variant="outline"
                onClick={this.handleExportEmergency}
                disabled={this.state.isExporting}
                loading={this.state.isExporting}
                id="btn-error-export"
              >
                Ekspor Cadangan Darurat
              </Button>
              <Button variant="ghost" onClick={this.handleHome} id="btn-error-home">
                Ke Beranda
              </Button>
            </div>

            <div className="pt-4 border-t border-border">
              <button
                type="button"
                onClick={this.handleRecoverApp}
                className="text-xs text-muted hover:text-danger underline"
                id="btn-error-recover-app"
              >
                Aplikasi tetap bermasalah? Pulihkan cache aplikasi &rarr;
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
