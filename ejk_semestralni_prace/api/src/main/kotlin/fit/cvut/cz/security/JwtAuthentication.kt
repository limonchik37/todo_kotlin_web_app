package fit.cvut.cz.security

import fit.cvut.cz.model.Role
import java.security.Principal


data class JwtAuthentication(
    override var userId: Long? = null,
    override var userRole: Role? = null,
    override var isAuthenticated: Boolean = false
) : Authentication {
    override val principal: Principal
        get() = Principal { userId?.toString() ?: "" }
}