// src/main/java/com/example/todo/config/JwtAuthenticationFilter.java
package com.example.todo.config;

import com.example.todo.repository.UserRepository;
import com.example.todo.security.JwtService;
import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.io.IOException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends GenericFilter {

    private static final Logger log = LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    private final JwtService jwtService;
    private final UserRepository userRepo;
    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest req = (HttpServletRequest) request;
        String header = req.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            log.info("提取的Token：{}", token);
            if (jwtService.validate(token)) {
                String userName = jwtService.getUserUsername(token);
                UserDetails user = userRepo.findByUsername(String.valueOf(userName)).orElse(null);
                if (user != null) {
                    log.info("用户存在，设置认证信息：{}", userName);
                    UsernamePasswordAuthenticationToken auth =
                            new UsernamePasswordAuthenticationToken(user, null, user.getAuthorities());
                    SecurityContextHolder.getContext().setAuthentication(auth);
                }else {
                    log.error("用户不存在：{}", userName);  //检测
                }
            }else {
                log.error("Token验证失败：{}", token); //检测
            }
        }else {
            log.warn("未携带有效Authorization头");  //检测
        }
        chain.doFilter(request, response);
    }
}