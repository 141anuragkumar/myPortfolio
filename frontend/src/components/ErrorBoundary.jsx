import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <p className="text-5xl mb-4">⚠️</p>
          <h1 className="font-display text-2xl font-bold mb-2">Something went wrong</h1>
          <p className="text-gray-400 mb-6">Please refresh the page — if this keeps happening, get in touch.</p>
          <button onClick={() => window.location.reload()} className="btn btn-primary">
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
