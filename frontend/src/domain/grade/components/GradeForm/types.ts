import type { GradeFormData } from '../../types';

export interface GradeFormProps {
  initialData?: GradeFormData;
  onSubmit: (data: GradeFormData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}
