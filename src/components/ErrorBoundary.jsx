import { Component } from "react";

/** Catches render errors so one broken section shows a recovery message instead of a blank page. */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="container" role="alert" style={{ paddingBlock: "var(--space-9)" }}>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>Something went wrong.</h1>
        <p style={{ marginTop: "var(--space-4)", color: "var(--color-text-muted)" }}>
          This page hit an unexpected error. Reloading usually fixes it.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            marginTop: "var(--space-6)",
            minHeight: 46,
            padding: "0 var(--space-5)",
            border: 0,
            borderRadius: "var(--radius-sm)",
            background: "var(--color-text)",
            color: "var(--color-bg)",
            fontWeight: 600,
          }}
        >
          Reload page
        </button>
      </div>
    );
  }
}
