"use client";
import React from "react";
import GlobalError from "./GlobalError";

// ErrorBoundary para capturar erros globais
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  constructor(props: any) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, errorInfo: any) {
    // Pode logar o erro em serviço externo
    // console.error(error, errorInfo);
  }
  render() {
    if (this.state.error) {
      return <GlobalError error={this.state.error} />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
