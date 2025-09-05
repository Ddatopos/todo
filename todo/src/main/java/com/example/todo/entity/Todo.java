// src/main/java/com/example/todo/entity/Todo.java
package com.example.todo.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "todos")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Todo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; //主键


    private String text;

    @JsonFormat(pattern = "yyyy-MM-dd")  // 指定格式为年月日
    private LocalDate dueDate;
    private boolean isComplete;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "username")
    private User user;
}