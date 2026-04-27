package com.example.grading.service;

import com.example.grading.dto.NoteDTO;
import com.example.grading.entity.Note;
import com.example.grading.exception.StudentNotFoundException;
import com.example.grading.exception.NoteNotFoundException;
import com.example.grading.exception.InvalidGradeException;
import com.example.grading.mapper.NoteMapper;
import com.example.grading.repository.NoteRepository;
import com.example.grading.client.EtudiantClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class NoteService {
    
    private final NoteRepository noteRepository;
    private final NoteMapper noteMapper;
    private final EtudiantClient etudiantClient;
    
    public List<NoteDTO> getAllNotes() {
        return noteRepository.findAll().stream()
                .map(noteMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public NoteDTO getNoteById(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new NoteNotFoundException("Note not found with id: " + id));
        return noteMapper.toDTO(note);
    }
    
    public List<NoteDTO> getNotesByStudentId(Long studentId) {
        validateStudentExists(studentId);
        return noteRepository.findByStudentId(studentId).stream()
                .map(noteMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public List<NoteDTO> getNotesByMatiere(String matiere) {
        return noteRepository.findByMatiere(matiere).stream()
                .map(noteMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public NoteDTO createNote(NoteDTO noteDTO) {
        validateGrade(noteDTO.getValeur());
        validateStudentExists(noteDTO.getStudentId());
        
        Note note = noteMapper.toEntity(noteDTO);
        Note savedNote = noteRepository.save(note);
        return noteMapper.toDTO(savedNote);
    }
    
    public NoteDTO updateNote(Long id, NoteDTO noteDTO) {
        validateGrade(noteDTO.getValeur());
        
        Note existingNote = noteRepository.findById(id)
                .orElseThrow(() -> new NoteNotFoundException("Note not found with id: " + id));
        
        if (!existingNote.getStudentId().equals(noteDTO.getStudentId())) {
            validateStudentExists(noteDTO.getStudentId());
        }
        
        existingNote.setStudentId(noteDTO.getStudentId());
        existingNote.setMatiere(noteDTO.getMatiere());
        existingNote.setValeur(noteDTO.getValeur());
        
        Note updatedNote = noteRepository.save(existingNote);
        return noteMapper.toDTO(updatedNote);
    }
    
    public void deleteNote(Long id) {
        if (!noteRepository.existsById(id)) {
            throw new NoteNotFoundException("Note not found with id: " + id);
        }
        noteRepository.deleteById(id);
    }
    
    public Double getAverageByStudentId(Long studentId) {
        validateStudentExists(studentId);
        return noteRepository.findAverageByStudentId(studentId)
                .orElse(0.0);
    }
    
    public Double getAverageByMatiere(String matiere) {
        return noteRepository.findAverageByMatiere(matiere)
                .orElse(0.0);
    }
    
    private void validateGrade(Double grade) {
        if (grade == null || grade < 0 || grade > 20) {
            throw new InvalidGradeException("Grade must be between 0 and 20");
        }
    }
    
    private void validateStudentExists(Long studentId) {
        try {
            Boolean exists = etudiantClient.existsById(studentId);
            if (exists == null || !exists) {
                throw new StudentNotFoundException("Student not found with id: " + studentId);
            }
        } catch (Exception e) {
            throw new StudentNotFoundException("Unable to validate student existence: " + e.getMessage());
        }
    }
}
