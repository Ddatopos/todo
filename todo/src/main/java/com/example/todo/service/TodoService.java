// src/main/java/com/example/todo/service/TodoService.java
package com.example.todo.service;

import ch.qos.logback.classic.Logger;
import com.example.todo.dto.TodoDto;
import com.example.todo.entity.Todo;
import com.example.todo.entity.User;
import com.example.todo.repository.TodoRepository;
import com.example.todo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TodoService {
    private final TodoRepository todoRepo;
    private final UserRepository userRepo;

    public List<TodoDto> list(String username) {
        User user = userRepo.findByUsername(username).orElseThrow();
        return todoRepo.findByUserUsername(username).stream()
                .map(t -> new TodoDto(t.getId(), t.getText(), t.getDueDate(), t.isComplete()))
                .collect(Collectors.toList());
    }

    @Transactional
    public TodoDto create(TodoDto dto, String username) {
        User user = userRepo.findByUsername(username).orElseThrow();
        LocalDate dueDate=dto.getDueDate();
        Todo todo = Todo.builder()
                .text(dto.getText())
                .dueDate(dueDate)
                .isComplete(dto.isComplete())
                .user(user)
                .build();
        todo = todoRepo.save(todo);
        return new TodoDto(todo.getId(), todo.getText(), todo.getDueDate(), todo.isComplete());

    }

    @Transactional
    public void update(Long id, TodoDto dto, String username) {
        User user = userRepo.findByUsername(username).orElseThrow();
        Todo todo = todoRepo.findById(id).orElseThrow();
        if (!todo.getUser().getUsername().equals(username))
            throw new RuntimeException("无权操作");
        todo.setText(dto.getText());
        todo.setDueDate(dto.getDueDate());
        todo.setComplete(dto.isComplete());
    }

    @Transactional
    public void delete(Long id, String username) {
        //User user = userRepo.findByUsername(username).orElseThrow();
        todoRepo.deleteByIdAndUserUsername(id, username);
    }
}