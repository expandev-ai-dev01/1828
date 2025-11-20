import { cn } from '@/core/utils/cn';
import type { GradeListProps } from './types';

export const GradeList = ({ grades, onEdit, onDelete, isDeleting }: GradeListProps) => {
  if (grades.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        <p className="text-gray-500">Nenhuma nota cadastrada ainda.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Aluno
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Matéria
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Nota
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {grades.map((grade) => (
            <tr key={grade.id} className="hover:bg-gray-50">
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                {grade.studentName}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{grade.subject}</td>
              <td className="whitespace-nowrap px-6 py-4 text-sm">
                <span
                  className={cn(
                    'font-medium',
                    grade.gradeValue < 6 ? 'text-red-600' : 'text-gray-900'
                  )}
                >
                  {grade.gradeValue.toFixed(1)}
                  {grade.gradeValue < 6 && (
                    <span className="ml-1" title="Abaixo da média">
                      ⚠️
                    </span>
                  )}
                </span>
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                <button
                  onClick={() => onEdit(grade)}
                  disabled={isDeleting}
                  className="mr-2 text-blue-600 hover:text-blue-800 disabled:opacity-50"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(grade.id)}
                  disabled={isDeleting}
                  className="text-red-600 hover:text-red-800 disabled:opacity-50"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
