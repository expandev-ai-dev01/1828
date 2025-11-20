import { useNavigate } from 'react-router-dom';

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Bem-vindo ao GradeBox</h2>
      <p className="mb-6 text-gray-600">
        Sistema minimalista para registro e consulta de notas de alunos.
      </p>
      <button
        onClick={() => navigate('/grades')}
        className="rounded-md bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Gerenciar Notas
      </button>
    </div>
  );
};

export default HomePage;
