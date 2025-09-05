// src/main/java/com/example/todo/controller/TodoController.java
package com.example.todo.controller;

import com.example.todo.dto.TodoDto;
import com.example.todo.service.TodoService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
public class TodoController {
    private final TodoService service;

    @GetMapping
    public List<TodoDto> list(org.springframework.security.core.Authentication auth) {
        return service.list(auth.getName());
    }

    @PostMapping
    public TodoDto create(@RequestBody TodoDto dto,
                          org.springframework.security.core.Authentication auth) {
        return service.create(dto, auth.getName());
    }

    @PutMapping("/{id}")
    public void update(@PathVariable("id") Long todoId, @RequestBody TodoDto dto,
                       org.springframework.security.core.Authentication auth) {
        service.update(todoId, dto, auth.getName());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Long todoId,
                       org.springframework.security.core.Authentication auth) {
        service.delete(todoId, auth.getName());
    }
}