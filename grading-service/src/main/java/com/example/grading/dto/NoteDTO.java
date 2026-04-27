package com.example.grading.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NoteDTO {
    
    private Long id;
    private Long studentId;
    private String matiere;
    private Double valeur;
    
    public NoteDTO(Long studentId, String matiere, Double valeur) {
        this.studentId = studentId;
        this.matiere = matiere;
        this.valeur = valeur;
    }
}
