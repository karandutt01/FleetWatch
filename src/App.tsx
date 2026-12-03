import './App.css'
import Dashboard from './features/shipments/components/dashboard/Dashboard'

function App() {

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            FleetWatch
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor and manage your shipments
          </p>
        </header>

        <Dashboard />
      </div>
    </main>

  )
}

export default App
