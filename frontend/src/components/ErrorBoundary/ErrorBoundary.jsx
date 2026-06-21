import { Component } from 'react';
import ErrorView from '../ErrorView/ErrorView';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
          <ErrorView
            message={this.state.error?.message || 'Something went wrong'}
          />
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
