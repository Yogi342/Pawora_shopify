import {
  Component,
  type ErrorInfo,
  type ReactNode,
} from 'react';

interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
  readonly errorMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public override state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected rendering error',
    };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('PAWORA ErrorBoundary caught error:', error, info);
  }

  private handleReload = (): void => {
    window.location.href = '/';
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F9F6] px-6 text-center text-[#1C241D]">
          <div className="max-w-md rounded-2xl border border-[#1B3320]/12 bg-white p-8 shadow-lg">
            <h1 className="text-2xl font-extrabold text-[#1B3320]">
              Oops — Playtime Paused
            </h1>
            <p className="mt-2 text-sm text-[#556258]">
              Something went wrong while loading this page. Click below to
              return safely to the PAWORA storefront.
            </p>
            {this.state.errorMessage && (
              <p className="mt-3 rounded-lg bg-[#F8F9F6] px-3 py-2 text-xs font-mono text-[#556258]">
                {this.state.errorMessage}
              </p>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-5 cursor-pointer rounded-xl bg-[#1B3320] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#25462C]"
            >
              Return to Home Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
