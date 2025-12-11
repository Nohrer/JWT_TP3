package com.elearning.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/me")
public class UserInfoController {

    /**
     * GET /me - Renvoie les claims du token JWT
     * Accessible à tous les utilisateurs authentifiés
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getUserInfo(@AuthenticationPrincipal Jwt jwt) {
        Map<String, Object> userInfo = new HashMap<>();
        
        // Informations de base
        userInfo.put("sub", jwt.getSubject());
        userInfo.put("preferred_username", jwt.getClaim("preferred_username"));
        userInfo.put("email", jwt.getClaim("email"));
        userInfo.put("given_name", jwt.getClaim("given_name"));
        userInfo.put("family_name", jwt.getClaim("family_name"));
        userInfo.put("name", jwt.getClaim("name"));
        
        // Rôles
        userInfo.put("roles", jwt.getClaim("roles"));
        
        // Métadonnées du token
        userInfo.put("issuer", jwt.getIssuer());
        userInfo.put("issued_at", jwt.getIssuedAt());
        userInfo.put("expires_at", jwt.getExpiresAt());
        
        // Tous les claims (pour debug)
        userInfo.put("all_claims", jwt.getClaims());
        
        return ResponseEntity.ok(userInfo);
    }
}
