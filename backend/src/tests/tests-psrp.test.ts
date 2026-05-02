import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import { addCandidate } from '../application/services/candidateService';
import { Candidate } from '../domain/models/Candidate';
import { Education } from '../domain/models/Education';
import { WorkExperience } from '../domain/models/WorkExperience';
import { Resume } from '../domain/models/Resume';

jest.mock('../domain/models/Candidate');
jest.mock('../domain/models/Education');
jest.mock('../domain/models/WorkExperience');
jest.mock('../domain/models/Resume');

describe('candidateService.addCandidate', () => {
    let mockCandidateSave: any;
    let mockEducationSave: any;
    let mockWorkExperienceSave: any;
    let mockResumeSave: any;

    beforeEach(() => {
        jest.clearAllMocks();

        mockCandidateSave = jest.fn<any>().mockResolvedValue({ id: 1, firstName: 'John' });
        (Candidate as unknown as jest.Mock).mockImplementation(() => ({
            save: mockCandidateSave,
            education: [],
            workExperience: [],
            resumes: []
        }));

        mockEducationSave = jest.fn<any>().mockResolvedValue({ id: 1 });
        (Education as unknown as jest.Mock).mockImplementation(() => ({
            save: mockEducationSave
        }));

        mockWorkExperienceSave = jest.fn<any>().mockResolvedValue({ id: 1 });
        (WorkExperience as unknown as jest.Mock).mockImplementation(() => ({
            save: mockWorkExperienceSave
        }));

        mockResumeSave = jest.fn<any>().mockResolvedValue({ id: 1 });
        (Resume as unknown as jest.Mock).mockImplementation(() => ({
            save: mockResumeSave
        }));
    });

    it('given_validCandidateData_when_addCandidate_then_successfullySavesCandidate', async () => {
        // Arrange
        const validData = {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            phone: '612345678',
            address: '123 Main St'
        };

        // Act
        const result = await addCandidate(validData);

        // Assert
        expect(Candidate).toHaveBeenCalledTimes(1);
        expect(Candidate).toHaveBeenCalledWith(validData);
        expect(mockCandidateSave).toHaveBeenCalledTimes(1);
        expect(result).toEqual({ id: 1, firstName: 'John' });
    });

    it('given_validCandidateDataWithRelatedEntities_when_addCandidate_then_savesAllEntities', async () => {
        // Arrange
        const validData = {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            educations: [
                { institution: 'MIT', title: 'BSc Computer Science', startDate: '2010-09-01', endDate: '2014-06-01' }
            ],
            workExperiences: [
                { company: 'Google', position: 'Software Engineer', startDate: '2015-01-01' }
            ],
            cv: { filePath: '/path/to/cv.pdf', fileType: 'application/pdf' }
        };

        // Act
        const result = await addCandidate(validData);

        // Assert
        expect(Candidate).toHaveBeenCalledTimes(1);
        expect(Education).toHaveBeenCalledTimes(1);
        expect(WorkExperience).toHaveBeenCalledTimes(1);
        expect(Resume).toHaveBeenCalledTimes(1);
        
        expect(mockCandidateSave).toHaveBeenCalledTimes(1);
        expect(mockEducationSave).toHaveBeenCalledTimes(1);
        expect(mockWorkExperienceSave).toHaveBeenCalledTimes(1);
        expect(mockResumeSave).toHaveBeenCalledTimes(1);
        
        expect(result).toEqual({ id: 1, firstName: 'John' });
    });

    it('given_missingRequiredFields_when_addCandidate_then_throwsValidationError', async () => {
        // Arrange
        const invalidData = {
            // Missing firstName, lastName, etc.
            email: 'john.doe@example.com'
        };

        // Act & Assert
        await expect(addCandidate(invalidData)).rejects.toThrow('Invalid name');
        expect(mockCandidateSave).not.toHaveBeenCalled();
    });

    it('given_invalidEmailFormat_when_addCandidate_then_throwsValidationError', async () => {
        // Arrange
        const invalidData = {
            firstName: 'John',
            lastName: 'Doe',
            email: 'invalid-email',
            phone: '612345678',
            address: '123 Main St'
        };

        // Act & Assert
        await expect(addCandidate(invalidData)).rejects.toThrow('Invalid email');
        expect(mockCandidateSave).not.toHaveBeenCalled();
    });

    it('given_duplicateEmail_when_addCandidate_then_throwsEmailExistsError', async () => {
        // Arrange
        const validData = {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com'
        };
        const uniqueConstraintError = new Error('Unique constraint failed') as any;
        uniqueConstraintError.code = 'P2002';
        mockCandidateSave.mockRejectedValueOnce(uniqueConstraintError);

        // Act & Assert
        await expect(addCandidate(validData)).rejects.toThrow('The email already exists in the database');
        expect(mockCandidateSave).toHaveBeenCalledTimes(1);
    });
});
