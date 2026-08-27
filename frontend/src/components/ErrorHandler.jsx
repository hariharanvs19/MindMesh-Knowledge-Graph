import React, { Component } from "react";

class ErrorHandler extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Application Error:", error);
    console.error("Component Stack:", errorInfo);

    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-handler">
          <div className="error-handler-card">
            <h2>Something went wrong</h2>

            <p className="error-message">
              {this.state.error?.message || "An unexpected error occurred."}
            </p>

            {this.state.errorInfo?.componentStack && (
              <details className="error-stack">
                <summary>View error details</summary>

                <pre>
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}

            <button
              type="button"
              onClick={this.handleReset}
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorHandler;