/**
 * @summary
 * Grade type definitions.
 * Defines all interfaces and types for grade operations.
 *
 * @module services/grade/gradeTypes
 */

export interface GradeEntity {
  id: number;
  idAccount: number;
  studentName: string;
  subject: string;
  gradeValue: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface GradeCreateRequest {
  idAccount: number;
  idUser: number;
  studentName: string;
  subject: string;
  gradeValue: number;
}

export interface GradeUpdateRequest {
  idAccount: number;
  idUser: number;
  id: number;
  studentName: string;
  subject: string;
  gradeValue: number;
}

export interface GradeListRequest {
  idAccount: number;
  idUser: number;
  studentName?: string;
  subject?: string;
}
