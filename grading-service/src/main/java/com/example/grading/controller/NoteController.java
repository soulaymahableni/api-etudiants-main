package com.example.grading.controller;

import com.example.grading.dto.NoteDTO;
import com.example.grading.service.NoteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
@Tag(name = "Notes Management", description = "API for managing student grades")
public class NoteController {
    
    private final NoteService noteService;
    
    @GetMapping
    @Operation(summary = "Get all notes", description = "Retrieve all grades from the system")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved all notes")
    public ResponseEntity<List<NoteDTO>> getAllNotes() {
        List<NoteDTO> notes = noteService.getAllNotes();
        return ResponseEntity.ok(notes);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get note by ID", description = "Retrieve a specific grade by its ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved the note"),
        @ApiResponse(responseCode = "404", description = "Note not found")
    })
    public ResponseEntity<NoteDTO> getNoteById(
            @Parameter(description = "ID of the note to retrieve") 
            @PathVariable Long id) {
        NoteDTO note = noteService.getNoteById(id);
        return ResponseEntity.ok(note);
    }
    
    @GetMapping("/student/{studentId}")
    @Operation(summary = "Get notes by student", description = "Retrieve all grades for a specific student")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved student notes"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<List<NoteDTO>> getNotesByStudentId(
            @Parameter(description = "ID of the student") 
            @PathVariable Long studentId) {
        List<NoteDTO> notes = noteService.getNotesByStudentId(studentId);
        return ResponseEntity.ok(notes);
    }
    
    @GetMapping("/subject/{matiere}")
    @Operation(summary = "Get notes by subject", description = "Retrieve all grades for a specific subject")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved subject notes")
    public ResponseEntity<List<NoteDTO>> getNotesByMatiere(
            @Parameter(description = "Name of the subject") 
            @PathVariable String matiere) {
        List<NoteDTO> notes = noteService.getNotesByMatiere(matiere);
        return ResponseEntity.ok(notes);
    }
    
    @GetMapping("/student/{studentId}/average")
    @Operation(summary = "Get student average", description = "Calculate average grade for a specific student")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully calculated average"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<Double> getStudentAverage(
            @Parameter(description = "ID of the student") 
            @PathVariable Long studentId) {
        Double average = noteService.getAverageByStudentId(studentId);
        return ResponseEntity.ok(average);
    }
    
    @GetMapping("/subject/{matiere}/average")
    @Operation(summary = "Get subject average", description = "Calculate average grade for a specific subject")
    @ApiResponse(responseCode = "200", description = "Successfully calculated average")
    public ResponseEntity<Double> getSubjectAverage(
            @Parameter(description = "Name of the subject") 
            @PathVariable String matiere) {
        Double average = noteService.getAverageByMatiere(matiere);
        return ResponseEntity.ok(average);
    }
    
    @PostMapping
    @Operation(summary = "Create a new note", description = "Add a new grade to the system")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Successfully created the note"),
        @ApiResponse(responseCode = "400", description = "Invalid input or grade out of range"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<NoteDTO> createNote(@Valid @RequestBody NoteDTO noteDTO) {
        NoteDTO createdNote = noteService.createNote(noteDTO);
        return new ResponseEntity<>(createdNote, HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update a note", description = "Update an existing grade")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully updated the note"),
        @ApiResponse(responseCode = "400", description = "Invalid input or grade out of range"),
        @ApiResponse(responseCode = "404", description = "Note not found")
    })
    public ResponseEntity<NoteDTO> updateNote(
            @Parameter(description = "ID of the note to update") 
            @PathVariable Long id,
            @Valid @RequestBody NoteDTO noteDTO) {
        NoteDTO updatedNote = noteService.updateNote(id, noteDTO);
        return ResponseEntity.ok(updatedNote);
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a note", description = "Remove a grade from the system")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Successfully deleted the note"),
        @ApiResponse(responseCode = "404", description = "Note not found")
    })
    public ResponseEntity<Void> deleteNote(
            @Parameter(description = "ID of the note to delete") 
            @PathVariable Long id) {
        noteService.deleteNote(id);
        return ResponseEntity.noContent().build();
    }
}
