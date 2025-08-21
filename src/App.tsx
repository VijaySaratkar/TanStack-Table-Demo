import React from 'react'
import ResponsiveTable from './components/ResponsiveTable'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>TanStack Table Demo</h1>
        <p>Responsive table with percentage-based column widths</p>
      </header>
      <main className="app-main">
        <ResponsiveTable />
      </main>
    </div>
  )
}

export default App
