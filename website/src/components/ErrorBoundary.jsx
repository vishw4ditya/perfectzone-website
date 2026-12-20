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
    console.error('PerfectZone UI Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-primary-light p-6">
          <div className="bg-white rounded-3xl p-8 max-w-md text-center shadow-soft">
            <h1 className="text-2xl font-bold text-dark-text mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-secondary-text mb-6">
              We encountered an unexpected error. Please refresh the page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full water-gradient text-white text-sm font-semibold"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
