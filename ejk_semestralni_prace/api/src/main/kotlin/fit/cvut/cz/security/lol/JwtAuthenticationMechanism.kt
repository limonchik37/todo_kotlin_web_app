package fit.cvut.cz.security.lol

import io.quarkus.security.credential.TokenCredential
import io.quarkus.security.identity.IdentityProviderManager
import io.quarkus.security.identity.SecurityIdentity
import io.quarkus.security.identity.request.TokenAuthenticationRequest
import io.quarkus.vertx.http.runtime.security.ChallengeData
import io.quarkus.vertx.http.runtime.security.HttpAuthenticationMechanism
import io.smallrye.mutiny.Uni
import io.vertx.ext.web.RoutingContext
import jakarta.enterprise.context.ApplicationScoped

@ApplicationScoped
class JwtAuthenticationMechanism : HttpAuthenticationMechanism {
    companion object {
        private const val AUTHORIZATION_HEADER = "Authorization"
        private const val BEARER_PREFIX = "Bearer "
    }

    override fun authenticate(
        context: RoutingContext,
        identityProviderManager: IdentityProviderManager
    ): Uni<SecurityIdentity> {
        val header = context.request().getHeader(AUTHORIZATION_HEADER)
        if (header.isNullOrBlank() || !header.startsWith(BEARER_PREFIX)) {
            return Uni.createFrom().nullItem()
        }
        val token = header.substring(BEARER_PREFIX.length)
        val request = TokenAuthenticationRequest(TokenCredential(token, "JWT"))
        return identityProviderManager.authenticate(request)
    }

    override fun getChallenge(context: RoutingContext): Uni<ChallengeData> =
        Uni.createFrom().nullItem()
}
