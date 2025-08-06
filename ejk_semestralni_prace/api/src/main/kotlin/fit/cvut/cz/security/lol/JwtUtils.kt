package fit.cvut.cz.security.lol

import fit.cvut.cz.model.Role
import fit.cvut.cz.security.JwtAuthentication
import io.jsonwebtoken.Claims
import fit.cvut.cz.security.JwtClaimsConstants

object JwtUtils {
    fun generate(claims: Claims): JwtAuthentication {
        val userId = claims.get(JwtClaimsConstants.USER_ID_KEY, Integer::class.java).toLong()
        val role = fetchRole(claims)
        return JwtAuthentication().apply {
            this.userId = userId
            this.userRole = role
            this.isAuthenticated = true
        }
    }

    private fun fetchRole(claims: Claims): Role {
        val roleStr = claims.get(JwtClaimsConstants.USER_ROLE_KEY, String::class.java)
        return Role.valueOf(roleStr)
    }
}