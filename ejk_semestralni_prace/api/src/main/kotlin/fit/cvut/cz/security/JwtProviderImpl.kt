package fit.cvut.cz.security

import fit.cvut.cz.model.entity.User
import io.jsonwebtoken.Claims
import io.jsonwebtoken.Jwts
import io.jsonwebtoken.security.Keys
import jakarta.enterprise.context.ApplicationScoped
import org.eclipse.microprofile.config.inject.ConfigProperty
import java.time.LocalDateTime
import java.time.ZoneId
import java.util.*
import javax.crypto.SecretKey

@ApplicationScoped
class JwtProviderImpl(
    @ConfigProperty(name = "todo_db.jwt.secret")
    secret: String,

    @ConfigProperty(name = "todo_db.jwt.access.age")
    private val accessTokenAge: Long,

    @ConfigProperty(name = "todo_db.jwt.refresh.age")
    private val refreshTokenAge: Long
) : JwtProvider {

    private val jwtSecret: SecretKey = Keys.hmacShaKeyFor(secret.toByteArray())

    override fun generateAccessToken(user: User): String {
        val now = LocalDateTime.now()
        val exp = Date.from(
            now.plusSeconds(accessTokenAge)
                .atZone(ZoneId.systemDefault())
                .toInstant()
        )

        return Jwts.builder()
            .setSubject(user.id!!.toString())
            .setExpiration(exp)
            .claim(JwtClaimsConstants.USER_ID_KEY,  user.id)
            .claim(JwtClaimsConstants.USER_ROLE_KEY, user.role!!.name)
            .claim(JwtClaimsConstants.CREATED_AT_KEY, now.toString())
            .claim(JwtClaimsConstants.TYPE_KEY, "ACCESS")
            .signWith(jwtSecret)
            .compact()
    }

    override fun generateRefreshToken(user: User): String {
        val now = LocalDateTime.now()
        val exp = Date.from(
            now.plusSeconds(refreshTokenAge)
                .atZone(ZoneId.systemDefault())
                .toInstant()
        )

        return Jwts.builder()
            .setSubject(user.id!!.toString())
            .setExpiration(exp)
            .claim(JwtClaimsConstants.USER_ID_KEY,  user.id)
            .claim(JwtClaimsConstants.USER_ROLE_KEY, user.role!!.name)
            .claim(JwtClaimsConstants.CREATED_AT_KEY, now.toString())
            .claim(JwtClaimsConstants.TYPE_KEY, "REFRESH")
            .signWith(jwtSecret)
            .compact()
    }
    override fun getAccessClaims(token: String): Claims? {
        return try {
            Jwts.parserBuilder()
                .setSigningKey(jwtSecret)
                .build()
                .parseClaimsJws(token)
                .body
        } catch (e: Exception) {
            null
        }
    }
}