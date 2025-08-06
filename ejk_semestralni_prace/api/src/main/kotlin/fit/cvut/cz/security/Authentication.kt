package fit.cvut.cz.security

import fit.cvut.cz.model.Role
import java.security.Principal


interface Authentication {
    val userId: Long?
    val userRole: Role?
    val isAuthenticated: Boolean
    val principal: Principal?
}