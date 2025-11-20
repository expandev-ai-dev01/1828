import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { GradeFormProps } from './types';

const gradeSchema = z.object({
  studentName: z
    .string()
    .min(3, 'O nome do aluno deve ter no mínimo 3 caracteres')
    .max(100, 'O nome do aluno deve ter no máximo 100 caracteres'),
  subject: z
    .string()
    .min(2, 'O nome da matéria deve ter no mínimo 2 caracteres')
    .max(50, 'O nome da matéria deve ter no máximo 50 caracteres'),
  gradeValue: z.coerce
    .number()
    .min(0, 'A nota deve ser no mínimo 0.0')
    .max(10, 'A nota deve ser no máximo 10.0'),
});

export const GradeForm = ({ initialData, onSubmit, onCancel, isSubmitting }: GradeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(gradeSchema),
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-1">
          Nome do Aluno *
        </label>
        <input
          id="studentName"
          type="text"
          {...register('studentName')}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isSubmitting}
        />
        {errors.studentName && (
          <p className="mt-1 text-sm text-red-600">{errors.studentName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
          Matéria *
        </label>
        <input
          id="subject"
          type="text"
          {...register('subject')}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isSubmitting}
        />
        {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="gradeValue" className="block text-sm font-medium text-gray-700 mb-1">
          Nota (0.0 - 10.0) *
        </label>
        <input
          id="gradeValue"
          type="number"
          step="0.1"
          {...register('gradeValue')}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isSubmitting}
        />
        {errors.gradeValue && (
          <p className="mt-1 text-sm text-red-600">{errors.gradeValue.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Salvando...' : 'Salvar'}
        </button>
      </div>
    </form>
  );
};
