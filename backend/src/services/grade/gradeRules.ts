/**
 * @summary
 * Grade business logic and database operations.
 * Handles all grade-related stored procedure calls.
 *
 * @module services/grade/gradeRules
 */

import { getPool } from '@/utils/database';
import { GradeCreateRequest, GradeUpdateRequest, GradeListRequest } from './gradeTypes';

export async function gradeCreate(params: GradeCreateRequest) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input('idAccount', params.idAccount)
    .input('studentName', params.studentName)
    .input('subject', params.subject)
    .input('gradeValue', params.gradeValue)
    .execute('spGradeCreate');

  return result.recordset[0];
}

export async function gradeGet(params: { idAccount: number; id: number }) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input('idAccount', params.idAccount)
    .input('id', params.id)
    .execute('spGradeGet');

  return result.recordset[0];
}

export async function gradeList(params: GradeListRequest) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input('idAccount', params.idAccount)
    .input('studentName', params.studentName || null)
    .input('subject', params.subject || null)
    .execute('spGradeList');

  return result.recordset;
}

export async function gradeUpdate(params: GradeUpdateRequest) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input('idAccount', params.idAccount)
    .input('id', params.id)
    .input('studentName', params.studentName)
    .input('subject', params.subject)
    .input('gradeValue', params.gradeValue)
    .execute('spGradeUpdate');

  return result.recordset[0];
}

export async function gradeDelete(params: { idAccount: number; id: number }) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input('idAccount', params.idAccount)
    .input('id', params.id)
    .execute('spGradeDelete');

  return result.recordset[0];
}
