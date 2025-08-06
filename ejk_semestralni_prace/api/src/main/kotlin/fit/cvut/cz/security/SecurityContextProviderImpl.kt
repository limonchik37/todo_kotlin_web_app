package fit.cvut.cz.security

import fit.cvut.cz.model.Role
import io.quarkus.security.identity.SecurityIdentity
import jakarta.enterprise.context.RequestScoped
import jakarta.inject.Inject

@RequestScoped
class SecurityContextProviderImpl @Inject constructor(
    private val identity: SecurityIdentity
) : SecurityContextProvider {

    override fun getAuthentication(): Authentication? =
        identity.getAttribute(SecurityContextConstants.AUTHENTICATION_PROPERTY)

    override fun getUserId(): Long? =
        getAuthentication()?.userId

    override fun getUserRole(): Role? =
        getAuthentication()?.userRole
}