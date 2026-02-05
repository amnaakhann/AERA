
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
    children?: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    public static getDerivedStateFromError(_: Error): State {
        return { hasError: true };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    public render() {
        const { hasError } = this.state;
        const { fallback, children } = this.props;

        if (hasError) {
            return fallback || (
                <div className="flex flex-col items-center justify-center p-12 bg-slate-900 border border-slate-800 rounded-3xl m-8">
                    <h2 className="text-xl font-bold text-white mb-4">Something went wrong</h2>
                    <p className="text-slate-400 mb-6 text-center max-w-md">
                        A critical UI error occurred. Please try refreshing the page or contact system administration.
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all"
                    >
                        Refresh System
                    </button>
                </div>
            );
        }

        return children;
    }
}

export default ErrorBoundary;
