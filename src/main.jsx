import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';

// Error boundary to catch rendering errors
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '50px', background: '#0a0a1a', color: '#ff6b6b', minHeight: '100vh' }}>
          <h1>Error Loading App</h1>
          <pre style={{ background: '#1a1a2e', padding: '20px', borderRadius: '8px' }}>
            {this.state.error?.toString()}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find the root element');
}

console.log('Starting React application...');

try {
  // Dynamic import to catch import errors
  import('./App.jsx').then(({ default: App }) => {
    console.log('App component loaded successfully');
    
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
    
    console.log('React rendered successfully');
  }).catch((error) => {
    console.error('Error loading App:', error);
    ReactDOM.createRoot(rootElement).render(
      <div style={{ padding: '50px', background: '#0a0a1a', color: '#ff6b6b', minHeight: '100vh' }}>
        <h1>Error Loading App Component</h1>
        <pre style={{ background: '#1a1a2e', padding: '20px', borderRadius: '8px' }}>
          {error.toString()}
        </pre>
      </div>
    );
  });
} catch (error) {
  console.error('Fatal error:', error);
  rootElement.innerHTML = `
    <div style="padding: 50px; background: #0a0a1a; color: #ff6b6b; min-height: 100vh;">
      <h1>Fatal Error</h1>
      <pre style="background: #1a1a2e; padding: 20px; border-radius: 8px;">
        ${error.toString()}
      </pre>
    </div>
  `;
}
