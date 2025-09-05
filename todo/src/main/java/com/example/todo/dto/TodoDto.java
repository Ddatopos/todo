package com.example.todo.dto;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;  // 新增：导入无参构造函数注解
import lombok.Data;
import java.time.LocalDate;
@Data
@NoArgsConstructor      // 新增：自动生成无参构造函数
@AllArgsConstructor
public class TodoDto {
    private Long id;
    private String text;
    private LocalDate dueDate;
    private boolean isComplete;
}