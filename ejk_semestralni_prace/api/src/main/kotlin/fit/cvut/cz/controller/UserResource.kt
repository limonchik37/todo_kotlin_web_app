package fit.cvut.cz.controller

import fit.cvut.cz.model.dto.UserDTO
import fit.cvut.cz.security.JwtAuthentication
import fit.cvut.cz.security.SecurityContextConstants
import fit.cvut.cz.service.UserService
import io.quarkus.security.identity.SecurityIdentity
import jakarta.annotation.security.RolesAllowed
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.ws.rs.Consumes
import jakarta.ws.rs.DELETE
import jakarta.ws.rs.GET
import jakarta.ws.rs.POST
import jakarta.ws.rs.PUT
import jakarta.ws.rs.Path
import jakarta.ws.rs.PathParam
import jakarta.ws.rs.Produces
import jakarta.ws.rs.core.MediaType
import jakarta.ws.rs.core.Response

@Path("/api/users")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@ApplicationScoped
@RolesAllowed("USER", "ADMIN")
//@Authenticated
class UserResource @Inject constructor(
    private val userService: UserService
) {
    @Inject
    lateinit var identity: SecurityIdentity

    @GET
    fun getAll(): List<UserDTO> = userService.getAll()

    @GET
    @Path("/me")
    fun me(): UserDTO {
        val auth = (identity
            .getAttribute(SecurityContextConstants.AUTHENTICATION_PROPERTY)
                as? JwtAuthentication)
            ?: throw IllegalStateException("User not authenticated")

        val userId = auth.userId
            ?: throw IllegalStateException("User ID missing")

        return userService.getById(userId)
    }

    @GET
    @Path("/{id}")
    fun getById(@PathParam("id") id: Long): UserDTO =
        userService.getById(id)

    @GET
    @Path("/email/{email}")
    fun findByEmail(@PathParam("email") email: String): UserDTO =
        userService.findByEmail(email)

    @POST
    fun create(dto: UserDTO): Response {
        val created = userService.create(dto)
        return Response.status(Response.Status.CREATED)
            .entity(created)
            .build()
    }

    @PUT
    @Path("/{id}")
    fun update(@PathParam("id") id: Long, dto: UserDTO): UserDTO =
        userService.update(id, dto)

    @DELETE
    @Path("/{id}")
    fun delete(@PathParam("id") id: Long): Response {
        userService.delete(id)
        return Response.status(Response.Status.NO_CONTENT).build()
    }
}
