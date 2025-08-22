package com.mycompany.myapp.web.rest;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

/**
 * REST controller for providing JWT tokens to the frontend.
 */
@RestController
@RequestMapping("/api/auth")
public class TokenResource {

    private static final Logger LOG = LoggerFactory.getLogger(TokenResource.class);

    /**
     * {@code GET  /token} : get the current JWT token.
     *
     * @param authentication the current authentication.
     * @return the JWT token information.
     */
    @GetMapping("/token")
    public ResponseEntity<Map<String, Object>> getToken(Authentication authentication) {
        LOG.debug("REST request to get JWT token");
        
        if (authentication == null) {
            LOG.warn("No authentication found");
            return ResponseEntity.status(401).build();
        }

        Map<String, Object> tokenInfo = new HashMap<>();
        
        try {
            if (authentication instanceof OAuth2AuthenticationToken) {
                // Handle OAuth2 authentication (OIDC)
                OAuth2AuthenticationToken oauth2Token = (OAuth2AuthenticationToken) authentication;
                Object principal = oauth2Token.getPrincipal();
                
                if (principal instanceof OidcUser) {
                    OidcUser oidcUser = (OidcUser) principal;
                    String idToken = oidcUser.getIdToken().getTokenValue();
                    
                    tokenInfo.put("access_token", idToken);
                    tokenInfo.put("token_type", "Bearer");
                    
                    // Add expiration information if available
                    Instant expiresAt = oidcUser.getIdToken().getExpiresAt();
                    if (expiresAt != null) {
                        long expiresIn = expiresAt.getEpochSecond() - Instant.now().getEpochSecond();
                        tokenInfo.put("expires_in", Math.max(0, expiresIn));
                        tokenInfo.put("expires_at", expiresAt.getEpochSecond());
                    }
                    
                    LOG.debug("Successfully extracted OIDC token");
                    return ResponseEntity.ok(tokenInfo);
                }
            } else if (authentication instanceof JwtAuthenticationToken) {
                // Handle JWT authentication
                JwtAuthenticationToken jwtToken = (JwtAuthenticationToken) authentication;
                Jwt jwt = jwtToken.getToken();
                
                tokenInfo.put("access_token", jwt.getTokenValue());
                tokenInfo.put("token_type", "Bearer");
                
                // Add expiration information if available
                Instant expiresAt = jwt.getExpiresAt();
                if (expiresAt != null) {
                    long expiresIn = expiresAt.getEpochSecond() - Instant.now().getEpochSecond();
                    tokenInfo.put("expires_in", Math.max(0, expiresIn));
                    tokenInfo.put("expires_at", expiresAt.getEpochSecond());
                }
                
                LOG.debug("Successfully extracted JWT token");
                return ResponseEntity.ok(tokenInfo);
            }
            
            LOG.warn("Unsupported authentication type: {}", authentication.getClass().getSimpleName());
            return ResponseEntity.status(400).body(Map.of("error", "Unsupported authentication type"));
            
        } catch (Exception e) {
            LOG.error("Error extracting token from authentication", e);
            return ResponseEntity.status(500).body(Map.of("error", "Failed to extract token"));
        }
    }
}
