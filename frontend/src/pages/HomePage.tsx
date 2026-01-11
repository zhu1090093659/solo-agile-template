export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
            Welcome to <span className="text-primary-600">[PROJECT_NAME]</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Solo Agile Template with React + FastAPI
          </p>
          <div className="mt-10">
            <p className="text-sm text-gray-400">
              Edit <code className="bg-gray-100 px-2 py-1 rounded">src/pages/HomePage.tsx</code> to get started
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
