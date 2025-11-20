import { useState } from 'react';
import { useGradeList } from '@/domain/grade/hooks/useGradeList';
import { GradeList } from '@/domain/grade/components/GradeList';
import { GradeForm } from '@/domain/grade/components/GradeForm';
import { LoadingSpinner } from '@/core/components/LoadingSpinner';
import { ErrorMessage } from '@/core/components/ErrorMessage';
import type { Grade, GradeFormData } from '@/domain/grade/types';

export const GradesPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGrade, setEditingGrade] = useState<Grade | null>(null);
  const [filters, setFilters] = useState({ studentName: '', subject: '' });

  const {
    data: grades,
    isLoading,
    error,
    create,
    update,
    remove,
    isCreating,
    isUpdating,
    isRemoving,
  } = useGradeList({
    filters: {
      studentName: filters.studentName || undefined,
      subject: filters.subject || undefined,
    },
  });

  const handleSubmit = async (data: GradeFormData) => {
    try {
      if (editingGrade) {
        await update({ id: editingGrade.id, data });
      } else {
        await create(data);
      }
      setIsFormOpen(false);
      setEditingGrade(null);
    } catch (error: unknown) {
      console.error('Error saving grade:', error);
    }
  };

  const handleEdit = (grade: Grade) => {
    setEditingGrade(grade);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta nota?')) {
      try {
        await remove(id);
      } catch (error: unknown) {
        console.error('Error deleting grade:', error);
      }
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingGrade(null);
  };

  if (error) {
    return (
      <ErrorMessage
        title="Erro ao carregar notas"
        message="Não foi possível carregar as notas. Tente novamente."
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Gerenciamento de Notas</h1>
        <button
          onClick={() => setIsFormOpen(true)}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Nova Nota
        </button>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="filterStudent" className="block text-sm font-medium text-gray-700 mb-1">
              Filtrar por Aluno
            </label>
            <input
              id="filterStudent"
              type="text"
              value={filters.studentName}
              onChange={(e) => setFilters({ ...filters, studentName: e.target.value })}
              placeholder="Nome do aluno"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="filterSubject" className="block text-sm font-medium text-gray-700 mb-1">
              Filtrar por Matéria
            </label>
            <input
              id="filterSubject"
              type="text"
              value={filters.subject}
              onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
              placeholder="Nome da matéria"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {isFormOpen && (
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            {editingGrade ? 'Editar Nota' : 'Nova Nota'}
          </h2>
          <GradeForm
            initialData={
              editingGrade
                ? {
                    studentName: editingGrade.studentName,
                    subject: editingGrade.subject,
                    gradeValue: editingGrade.gradeValue,
                  }
                : undefined
            }
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isSubmitting={isCreating || isUpdating}
          />
        </div>
      )}

      {isLoading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <GradeList
          grades={grades || []}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isDeleting={isRemoving}
        />
      )}
    </div>
  );
};

export default GradesPage;
