import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="bg-white border-2 border-black rounded-xl p-12 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-4xl font-black mb-12 tracking-tighter">AI VIVA PLATFORM</h1>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={() => navigate('/mentor/dashboard')}
            className="px-8 py-4 bg-black text-white rounded-lg font-bold hover:bg-gray-800 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            I am a Mentor
          </button>
          <button 
            onClick={() => navigate('/student')}
            className="px-8 py-4 bg-white text-black border-2 border-black rounded-lg font-bold hover:bg-gray-50 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            I am a Student
          </button>
        </div>
      </div>
    </div>
  );
};
