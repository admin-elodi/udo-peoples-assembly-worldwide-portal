// src/ErrorBoundary.tsx
import { Component, ErrorInfo, ReactNode } from 'react'

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo)
  }
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong. Check the console.</h1>
    }
    return this.props.children
  }
}
export default ErrorBoundary