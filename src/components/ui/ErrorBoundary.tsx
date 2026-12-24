import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Craftora ErrorBoundary caught:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, message: '' });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="paper-grain flex min-h-screen items-center justify-center bg-parchment px-4 py-12 text-ink">
          <div
            role="alert"
            className="w-full max-w-lg rounded-3xl border border-terracotta/30 bg-cream p-8 text-center shadow-sm"
          >
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta-dark">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="craft-h2">Craftora ran into an unexpected error</h1>
            <p className="craft-body mt-2.5">
              We couldn’t finish displaying this page. Reloading usually resolves temporary glitches,
              or you can return to the home page.
            </p>
            {this.state.message && (
              <p className="mt-4 rounded-xl border border-stone bg-sand/70 px-3.5 py-2 font-mono text-[11px] text-taupe">
                {this.state.message}
              </p>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="craft-btn craft-btn-primary craft-btn-md"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Reload App
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="craft-btn craft-btn-outline craft-btn-md"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
