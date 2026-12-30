import { Component } from 'react';

/** Keeps a failed lazy download or missing WebGL from blanking the whole app. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <p className="error" role="alert">{this.props.message}</p>;
  }
}
