// src/main/java/com/example/todo/repository/TodoRepository.java
package com.example.todo.repository;

import com.example.todo.entity.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TodoRepository extends JpaRepository<Todo, Long> {
    List<Todo> findByUserUsername(String username);
    @Modifying
    @Query("delete from Todo t where t.id = :id and t.user.username = :username")
    void deleteByIdAndUserUsername(@Param("id") Long id, @Param("username") String username);
}