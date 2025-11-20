export interface Grade {
  id: number;
  studentName: string;
  subject: string;
  gradeValue: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface GradeListParams {
  studentName?: string;
  subject?: string;
}

export interface CreateGradeDto {
  studentName: string;
  subject: string;
  gradeValue: number;
}

export interface UpdateGradeDto {
  studentName: string;
  subject: string;
  gradeValue: number;
}

export interface GradeFormData {
  studentName: string;
  subject: string;
  gradeValue: number;
}
