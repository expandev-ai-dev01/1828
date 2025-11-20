-- =====================================================
-- Database Migration: Initial Schema
-- =====================================================
-- IMPORTANT: Always use [dbo] schema in this file.
-- The migration-runner will automatically replace [dbo] with [project_repositoryname]
-- at runtime based on the PROJECT_ID environment variable.
-- DO NOT hardcode [project_XXX] - always use [dbo]!
-- DO NOT create schema here - migration-runner creates it programmatically.
--
-- NAMING CONVENTION (CRITICAL):
-- Use camelCase for ALL column names to align with JavaScript/TypeScript frontend
-- CORRECT: [userId], [createdAt], [firstName]
-- WRONG: [user_id], [created_at], [first_name]
-- Exception: [id] is always lowercase
-- =====================================================

-- =====================================================
-- TABLES
-- =====================================================

/**
 * @table grade Student grade records
 * @multitenancy true
 * @softDelete false
 * @alias grd
 */
CREATE TABLE [dbo].[grade] (
  [id] INTEGER IDENTITY(1, 1) NOT NULL,
  [idAccount] INTEGER NOT NULL,
  [studentName] NVARCHAR(100) NOT NULL,
  [subject] NVARCHAR(100) NOT NULL,
  [gradeValue] NUMERIC(5, 2) NOT NULL,
  [createdAt] DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
  [updatedAt] DATETIME2 NOT NULL DEFAULT GETUTCDATE()
);
GO

-- =====================================================
-- PRIMARY KEYS
-- =====================================================

/**
 * @primaryKey pkGrade
 * @keyType Object
 */
ALTER TABLE [dbo].[grade]
ADD CONSTRAINT [pkGrade] PRIMARY KEY CLUSTERED ([id]);
GO

-- =====================================================
-- INDEXES
-- =====================================================

/**
 * @index ixGrade_Account
 * @type ForeignKey
 */
CREATE NONCLUSTERED INDEX [ixGrade_Account]
ON [dbo].[grade]([idAccount]);
GO

/**
 * @index ixGrade_Account_StudentName
 * @type Search
 */
CREATE NONCLUSTERED INDEX [ixGrade_Account_StudentName]
ON [dbo].[grade]([idAccount], [studentName])
INCLUDE ([subject], [gradeValue], [createdAt]);
GO

/**
 * @index ixGrade_Account_Subject
 * @type Search
 */
CREATE NONCLUSTERED INDEX [ixGrade_Account_Subject]
ON [dbo].[grade]([idAccount], [subject])
INCLUDE ([studentName], [gradeValue], [createdAt]);
GO

-- =====================================================
-- STORED PROCEDURES
-- =====================================================

/**
 * @summary
 * Creates a new grade record for a student.
 *
 * @procedure spGradeCreate
 * @schema dbo
 * @type stored-procedure
 *
 * @endpoints
 * - POST /api/v1/internal/grade
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {NVARCHAR(100)} studentName
 *   - Required: Yes
 *   - Description: Name of the student
 *
 * @param {NVARCHAR(100)} subject
 *   - Required: Yes
 *   - Description: Subject name
 *
 * @param {NUMERIC(5,2)} gradeValue
 *   - Required: Yes
 *   - Description: Grade value (0-100)
 *
 * @returns {INT} id - Created grade identifier
 *
 * @testScenarios
 * - Valid creation with all parameters
 * - Validation failure for missing parameters
 * - Validation failure for invalid grade value
 */
CREATE OR ALTER PROCEDURE [dbo].[spGradeCreate]
  @idAccount INTEGER,
  @studentName NVARCHAR(100),
  @subject NVARCHAR(100),
  @gradeValue NUMERIC(5, 2)
AS
BEGIN
  SET NOCOUNT ON;

  /**
   * @validation Validate required parameters
   * @throw {idAccountRequired}
   */
  IF (@idAccount IS NULL)
  BEGIN
    ;THROW 51000, 'idAccountRequired', 1;
  END;

  /**
   * @validation Validate student name
   * @throw {studentNameRequired}
   */
  IF (@studentName IS NULL OR LTRIM(RTRIM(@studentName)) = '')
  BEGIN
    ;THROW 51000, 'studentNameRequired', 1;
  END;

  /**
   * @validation Validate subject
   * @throw {subjectRequired}
   */
  IF (@subject IS NULL OR LTRIM(RTRIM(@subject)) = '')
  BEGIN
    ;THROW 51000, 'subjectRequired', 1;
  END;

  /**
   * @validation Validate grade value
   * @throw {gradeValueRequired}
   */
  IF (@gradeValue IS NULL)
  BEGIN
    ;THROW 51000, 'gradeValueRequired', 1;
  END;

  /**
   * @validation Validate grade value range
   * @throw {gradeValueMustBeBetween0And100}
   */
  IF (@gradeValue < 0 OR @gradeValue > 100)
  BEGIN
    ;THROW 51000, 'gradeValueMustBeBetween0And100', 1;
  END;

  BEGIN TRY
    /**
     * @rule {db-grade-create} Insert new grade record
     */
    BEGIN TRAN;

      INSERT INTO [dbo].[grade] ([idAccount], [studentName], [subject], [gradeValue], [createdAt], [updatedAt])
      VALUES (@idAccount, @studentName, @subject, @gradeValue, GETUTCDATE(), GETUTCDATE());

      /**
       * @output {GradeCreateResult, 1, 1}
       * @column {INT} id
       * - Description: Created grade identifier
       */
      SELECT SCOPE_IDENTITY() AS [id];

    COMMIT TRAN;
  END TRY
  BEGIN CATCH
    ROLLBACK TRAN;
    THROW;
  END CATCH;
END;
GO

/**
 * @summary
 * Retrieves a specific grade record by ID.
 *
 * @procedure spGradeGet
 * @schema dbo
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/grade/:id
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {INT} id
 *   - Required: Yes
 *   - Description: Grade identifier
 *
 * @testScenarios
 * - Valid retrieval with existing grade
 * - Not found scenario with non-existent ID
 * - Security validation with wrong account
 */
CREATE OR ALTER PROCEDURE [dbo].[spGradeGet]
  @idAccount INTEGER,
  @id INTEGER
AS
BEGIN
  SET NOCOUNT ON;

  /**
   * @validation Validate required parameters
   * @throw {idAccountRequired}
   */
  IF (@idAccount IS NULL)
  BEGIN
    ;THROW 51000, 'idAccountRequired', 1;
  END;

  /**
   * @validation Validate grade ID
   * @throw {idRequired}
   */
  IF (@id IS NULL)
  BEGIN
    ;THROW 51000, 'idRequired', 1;
  END;

  /**
   * @validation Verify grade exists
   * @throw {gradeNotFound}
   */
  IF NOT EXISTS (SELECT * FROM [dbo].[grade] [grd] WHERE [grd].[id] = @id AND [grd].[idAccount] = @idAccount)
  BEGIN
    ;THROW 51000, 'gradeNotFound', 1;
  END;

  /**
   * @output {GradeDetail, 1, n}
   * @column {INT} id - Grade identifier
   * @column {NVARCHAR} studentName - Student name
   * @column {NVARCHAR} subject - Subject name
   * @column {NUMERIC} gradeValue - Grade value
   * @column {DATETIME2} createdAt - Creation timestamp
   * @column {DATETIME2} updatedAt - Last update timestamp
   */
  SELECT
    [grd].[id],
    [grd].[studentName],
    [grd].[subject],
    [grd].[gradeValue],
    [grd].[createdAt],
    [grd].[updatedAt]
  FROM [dbo].[grade] [grd]
  WHERE [grd].[id] = @id
    AND [grd].[idAccount] = @idAccount;
END;
GO

/**
 * @summary
 * Lists all grade records with optional filtering.
 *
 * @procedure spGradeList
 * @schema dbo
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/grade
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {NVARCHAR(100)} studentName
 *   - Required: No
 *   - Description: Filter by student name (partial match)
 *
 * @param {NVARCHAR(100)} subject
 *   - Required: No
 *   - Description: Filter by subject (partial match)
 *
 * @testScenarios
 * - List all grades without filters
 * - Filter by student name
 * - Filter by subject
 * - Filter by both student name and subject
 */
CREATE OR ALTER PROCEDURE [dbo].[spGradeList]
  @idAccount INTEGER,
  @studentName NVARCHAR(100) = NULL,
  @subject NVARCHAR(100) = NULL
AS
BEGIN
  SET NOCOUNT ON;

  /**
   * @validation Validate required parameters
   * @throw {idAccountRequired}
   */
  IF (@idAccount IS NULL)
  BEGIN
    ;THROW 51000, 'idAccountRequired', 1;
  END;

  /**
   * @output {GradeList, n, n}
   * @column {INT} id - Grade identifier
   * @column {NVARCHAR} studentName - Student name
   * @column {NVARCHAR} subject - Subject name
   * @column {NUMERIC} gradeValue - Grade value
   * @column {DATETIME2} createdAt - Creation timestamp
   * @column {DATETIME2} updatedAt - Last update timestamp
   */
  SELECT
    [grd].[id],
    [grd].[studentName],
    [grd].[subject],
    [grd].[gradeValue],
    [grd].[createdAt],
    [grd].[updatedAt]
  FROM [dbo].[grade] [grd]
  WHERE [grd].[idAccount] = @idAccount
    AND (@studentName IS NULL OR [grd].[studentName] LIKE '%' + @studentName + '%')
    AND (@subject IS NULL OR [grd].[subject] LIKE '%' + @subject + '%')
  ORDER BY
    [grd].[createdAt] DESC,
    [grd].[id] DESC;
END;
GO

/**
 * @summary
 * Updates an existing grade record.
 *
 * @procedure spGradeUpdate
 * @schema dbo
 * @type stored-procedure
 *
 * @endpoints
 * - PUT /api/v1/internal/grade/:id
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {INT} id
 *   - Required: Yes
 *   - Description: Grade identifier
 *
 * @param {NVARCHAR(100)} studentName
 *   - Required: Yes
 *   - Description: Updated student name
 *
 * @param {NVARCHAR(100)} subject
 *   - Required: Yes
 *   - Description: Updated subject name
 *
 * @param {NUMERIC(5,2)} gradeValue
 *   - Required: Yes
 *   - Description: Updated grade value (0-100)
 *
 * @testScenarios
 * - Valid update with all parameters
 * - Validation failure for missing parameters
 * - Validation failure for invalid grade value
 * - Not found scenario with non-existent ID
 */
CREATE OR ALTER PROCEDURE [dbo].[spGradeUpdate]
  @idAccount INTEGER,
  @id INTEGER,
  @studentName NVARCHAR(100),
  @subject NVARCHAR(100),
  @gradeValue NUMERIC(5, 2)
AS
BEGIN
  SET NOCOUNT ON;

  /**
   * @validation Validate required parameters
   * @throw {idAccountRequired}
   */
  IF (@idAccount IS NULL)
  BEGIN
    ;THROW 51000, 'idAccountRequired', 1;
  END;

  /**
   * @validation Validate grade ID
   * @throw {idRequired}
   */
  IF (@id IS NULL)
  BEGIN
    ;THROW 51000, 'idRequired', 1;
  END;

  /**
   * @validation Validate student name
   * @throw {studentNameRequired}
   */
  IF (@studentName IS NULL OR LTRIM(RTRIM(@studentName)) = '')
  BEGIN
    ;THROW 51000, 'studentNameRequired', 1;
  END;

  /**
   * @validation Validate subject
   * @throw {subjectRequired}
   */
  IF (@subject IS NULL OR LTRIM(RTRIM(@subject)) = '')
  BEGIN
    ;THROW 51000, 'subjectRequired', 1;
  END;

  /**
   * @validation Validate grade value
   * @throw {gradeValueRequired}
   */
  IF (@gradeValue IS NULL)
  BEGIN
    ;THROW 51000, 'gradeValueRequired', 1;
  END;

  /**
   * @validation Validate grade value range
   * @throw {gradeValueMustBeBetween0And100}
   */
  IF (@gradeValue < 0 OR @gradeValue > 100)
  BEGIN
    ;THROW 51000, 'gradeValueMustBeBetween0And100', 1;
  END;

  /**
   * @validation Verify grade exists
   * @throw {gradeNotFound}
   */
  IF NOT EXISTS (SELECT * FROM [dbo].[grade] [grd] WHERE [grd].[id] = @id AND [grd].[idAccount] = @idAccount)
  BEGIN
    ;THROW 51000, 'gradeNotFound', 1;
  END;

  BEGIN TRY
    /**
     * @rule {db-grade-update} Update grade record
     */
    BEGIN TRAN;

      UPDATE [dbo].[grade]
      SET
        [studentName] = @studentName,
        [subject] = @subject,
        [gradeValue] = @gradeValue,
        [updatedAt] = GETUTCDATE()
      WHERE [id] = @id
        AND [idAccount] = @idAccount;

      /**
       * @output {GradeUpdateResult, 1, 1}
       * @column {INT} id
       * - Description: Updated grade identifier
       */
      SELECT @id AS [id];

    COMMIT TRAN;
  END TRY
  BEGIN CATCH
    ROLLBACK TRAN;
    THROW;
  END CATCH;
END;
GO

/**
 * @summary
 * Deletes a grade record (hard delete).
 *
 * @procedure spGradeDelete
 * @schema dbo
 * @type stored-procedure
 *
 * @endpoints
 * - DELETE /api/v1/internal/grade/:id
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {INT} id
 *   - Required: Yes
 *   - Description: Grade identifier
 *
 * @testScenarios
 * - Valid deletion with existing grade
 * - Not found scenario with non-existent ID
 * - Security validation with wrong account
 */
CREATE OR ALTER PROCEDURE [dbo].[spGradeDelete]
  @idAccount INTEGER,
  @id INTEGER
AS
BEGIN
  SET NOCOUNT ON;

  /**
   * @validation Validate required parameters
   * @throw {idAccountRequired}
   */
  IF (@idAccount IS NULL)
  BEGIN
    ;THROW 51000, 'idAccountRequired', 1;
  END;

  /**
   * @validation Validate grade ID
   * @throw {idRequired}
   */
  IF (@id IS NULL)
  BEGIN
    ;THROW 51000, 'idRequired', 1;
  END;

  /**
   * @validation Verify grade exists
   * @throw {gradeNotFound}
   */
  IF NOT EXISTS (SELECT * FROM [dbo].[grade] [grd] WHERE [grd].[id] = @id AND [grd].[idAccount] = @idAccount)
  BEGIN
    ;THROW 51000, 'gradeNotFound', 1;
  END;

  BEGIN TRY
    /**
     * @rule {db-grade-delete} Hard delete grade record
     */
    BEGIN TRAN;

      DELETE FROM [dbo].[grade]
      WHERE [id] = @id
        AND [idAccount] = @idAccount;

      /**
       * @output {GradeDeleteResult, 1, 1}
       * @column {INT} id
       * - Description: Deleted grade identifier
       */
      SELECT @id AS [id];

    COMMIT TRAN;
  END TRY
  BEGIN CATCH
    ROLLBACK TRAN;
    THROW;
  END CATCH;
END;
GO