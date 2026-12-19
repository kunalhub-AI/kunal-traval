import React from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('3D Component boundary caught:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex h-full min-h-[240px] w-full items-center justify-center rounded-3xl border border-amber-500/20 bg-[#0d1017] p-6 text-center text-xs text-slate-400">
            Interactive 3D view switched to lightweight mode for this device.
          </div>
        )
      );
    }
    return this.props.children;
  }
}
