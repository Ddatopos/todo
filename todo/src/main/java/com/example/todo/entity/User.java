package com.example.todo.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User implements UserDetails {

//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
     @Id
    @Column(unique = true, nullable = false)
    private String username;  //把用户名作为主键

//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;

    @Column(nullable = false)
    private String password;

    /* ===== 预留角色字段，后续可扩展 =====
       示例数据：ROLE_USER / ROLE_ADMIN
    */
    @Column(nullable = false)  // 确保数据库字段非空
    @Builder.Default  // Lombok构建器默认值注解
    private String role = "ROLE_USER";  // 初始化为普通用户角色

    /* ===== UserDetails 接口实现 ===== */

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // 根据 role 字段动态返回权限
        return List.of(new SimpleGrantedAuthority(role));
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}