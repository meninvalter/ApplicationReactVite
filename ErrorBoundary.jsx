import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Erro inesperado" };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="card error-boundary">
          <h2>⚠️ Algo deu errado</h2>
          <p>{this.state.message}</p>
          <button onClick={() => window.location.reload()} className="save">
            Recarregar página
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
