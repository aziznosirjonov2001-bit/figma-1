import { useState } from 'react';
import MainPage from './pages/MainPage';
import CoursePage from './pages/CoursePage';

export default function App() {
  const [page, setPage] = useState('main');

  return (
    <div className="min-h-screen w-full bg-[#fdfdfd] flex flex-col items-center overflow-x-hidden">
      {/* Top quick-switch bar for navigating between the two Figma pages */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#10b582] text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium">
        <button
          onClick={() => {
            setPage('main');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`px-3 py-1 rounded-full transition cursor-pointer ${
            page === 'main' ? 'bg-white text-[#10b582]' : 'hover:bg-white/20'
          }`}
        >
          Main
        </button>
        <button
          onClick={() => {
            setPage('course');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`px-3 py-1 rounded-full transition cursor-pointer ${
            page === 'course' ? 'bg-white text-[#10b582]' : 'hover:bg-white/20'
          }`}
        >
          Course Page
        </button>
      </div>

      <div
        className="relative w-[1440px] shrink-0 origin-top"
        style={{ height: page === 'main' ? '4114px' : '4693px' }}
        onClick={(e) => {
          const text = e.target?.textContent?.trim();
          if (text === 'Курсы' || text === 'Motion design' || text === 'Все курсы') {
            setPage('course');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (text === 'О нас' || text === 'О платформе') {
            setPage('main');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      >
        {page === 'main' ? <MainPage /> : <CoursePage />}
      </div>
    </div>
  );
}

