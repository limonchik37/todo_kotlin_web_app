package fit.cvut.cz.security.lol

import fit.cvut.cz.security.JwtProvider
import fit.cvut.cz.security.SecurityContextConstants
import io.quarkus.security.identity.AuthenticationRequestContext
import io.quarkus.security.identity.IdentityProvider
import io.quarkus.security.identity.SecurityIdentity
import io.quarkus.security.identity.request.TokenAuthenticationRequest
import io.quarkus.security.runtime.QuarkusSecurityIdentity
import io.smallrye.mutiny.Uni
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class JwtIdentityProvider @Inject constructor(
    private val jwtProvider: JwtProvider
) : IdentityProvider<TokenAuthenticationRequest> {

    override fun authenticate(
        request: TokenAuthenticationRequest,
        context: AuthenticationRequestContext
    ): Uni<SecurityIdentity> {
        val token = request.token.token ?: return Uni.createFrom().nullItem()
        val claims = jwtProvider.getAccessClaims(token)
            ?: return Uni.createFrom().nullItem()


        val auth = JwtUtils.generate(claims).apply {
            isAuthenticated = true
        }

        val identity = QuarkusSecurityIdentity.builder()
            .setPrincipal(auth.principal)
            .addRole(auth.userRole!!.name)
            .addAttribute(SecurityContextConstants.AUTHENTICATION_PROPERTY, auth)
            .build()

        return Uni.createFrom().item(identity)
    }

    override fun getRequestType(): Class<TokenAuthenticationRequest> =
        TokenAuthenticationRequest::class.java
}
