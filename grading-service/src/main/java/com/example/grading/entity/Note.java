package com.example.grading.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "notes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Note {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "student_id", nullable = false)
    private Long studentId;
    
    @Column(name = "matiere", nullable = false)
    private String matiere;
    
    @Column(name = "valeur", nullable = false)
    private Double valeur;
    
    public Note(Long studentId, String matiere, Double valeur) {
        this.studentId = studentId;
        this.matiere = matiere;
        this.valeur = valeur;
    }
}
