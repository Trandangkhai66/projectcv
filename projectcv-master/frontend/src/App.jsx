import React, { useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import EditorPage from './pages/EditorPage';
import MyCVsPage from './pages/MyCVsPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
// Import component xem chia sẻ (Nếu bạn để trong folder components thì sửa đường dẫn nhé)
import PublicView from './components/PublicView'; 

export default function App(){
  const [isLoggedIn, setIsLoggedIn] = React.useState(localStorage.getItem('authToken'));
  const [user, setUser] = React.useState(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null);
  const [currentPath, setCurrentPath] = React.useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      const token = localStorage.getItem('authToken');
      setIsLoggedIn(token);
      const userData = localStorage.getItem('user');
      setUser(userData ? JSON.parse(userData) : null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.dispatchEvent(new Event('popstate'));
  };

  return (
    <div className="min-h-screen font-inter bg-slate-50 text-slate-800">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('/')}>
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-md flex items-center justify-center text-white font-bold">RB</div>
            <div>
              <h1 className="text-lg font-semibold">Resume Builder</h1>
              <p className="text-sm text-slate-500">Create your professional CV</p>
            </div>
          </div>

          <nav className="flex items-center gap-6">
            <button className="text-sm text-slate-700 hover:text-slate-900" onClick={() => navigateTo('/')}>Dashboard</button>
            <button className="text-sm text-slate-700 hover:text-slate-900" onClick={() => navigateTo('/my-cvs')}>My CVs</button>
            <button className="text-sm text-slate-700 hover:text-slate-900" onClick={() => navigateTo('/editor')}>Create New</button>
            
            {isLoggedIn ? (
              <div className="flex items-center gap-4 ml-4">
                <span className="text-sm text-slate-600">{user?.name}</span>
                <button
                  onClick={() => navigateTo('/profile')}
                  className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold hover:bg-indigo-700"
                >
                  {user?.name?.charAt(0) || 'U'}
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigateTo('/auth')}
                className="ml-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Sign In
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <RoutesShim path={currentPath} isLoggedIn={isLoggedIn} />
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-6 text-sm text-slate-500 border-t mt-12 text-center">
        © {new Date().getFullYear()} Resume Builder - Create, edit, and share your professional CV
      </footer>
    </div>
  );
}

// Hàm điều hướng tùy chỉnh (Custom Router Logic)
function RoutesShim({ path, isLoggedIn }){
  // FR-3.2: Xử lý Link chia sẻ (VD: /share/12345)
  // Logic: Kiểm tra xem đường dẫn có bắt đầu bằng /share/ không
  if(path.startsWith('/share/')) {
    const parts = path.split('/'); 
    const shareId = parts[2]; // Lấy phần ID phía sau (index 2)
    return <PublicView cvId={shareId} />;
  }

  // FR-1.2.1: Xử lý Link sửa CV cụ thể (VD: /editor/12345)
  // Logic: Kiểm tra xem đường dẫn có bắt đầu bằng /editor không
  if(path.startsWith('/editor')) {
    const parts = path.split('/');
    const cvId = parts[2]; // Lấy ID nếu có. Nếu không có (tạo mới) thì cvId là undefined
    
    // FR-1.1.2: Cho phép cả khách (chưa login) vào Editor
    return <EditorPage cvId={cvId} />;
  }

  // Các trang yêu cầu đăng nhập
  if(path.startsWith('/profile')) return isLoggedIn ? <ProfilePage /> : <AuthPage />;
  if(path.startsWith('/my-cvs')) return isLoggedIn ? <MyCVsPage /> : <AuthPage />;
  
  // Trang Auth
  if(path.startsWith('/auth')) return <AuthPage />;
  
  // Mặc định về Dashboard
  return <Dashboard />;
}