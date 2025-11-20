import { Outlet, Link, useLocation } from 'react-router-dom';

export const RootLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-gray-900">
              GradeBox
            </Link>
            <nav className="flex gap-4">
              <Link
                to="/"
                className={`text-sm font-medium ${
                  location.pathname === '/' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Início
              </Link>
              <Link
                to="/grades"
                className={`text-sm font-medium ${
                  location.pathname === '/grades'
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Notas
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};
