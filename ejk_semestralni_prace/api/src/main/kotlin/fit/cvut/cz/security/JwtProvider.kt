package fit.cvut.cz.security

import fit.cvut.cz.model.entity.User
import io.jsonwebtoken.Claims

interface JwtProvider {
    fun generateAccessToken(user: User): String
    fun generateRefreshToken(user: User): String
    fun getAccessClaims(token: String): Claims?
}