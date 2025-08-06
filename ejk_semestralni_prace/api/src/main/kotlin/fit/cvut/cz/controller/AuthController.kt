package fit.cvut.cz.controller

import fit.cvut.cz.model.dto.JwtResponseDTO
import fit.cvut.cz.model.dto.LoginDTO
import fit.cvut.cz.model.dto.RegistrationDTO
import fit.cvut.cz.service.UserService
import jakarta.annotation.security.PermitAll
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.ws.rs.Consumes
import jakarta.ws.rs.POST
import jakarta.ws.rs.Path
import jakarta.ws.rs.Produces
import jakarta.ws.rs.core.MediaType


@Path("/security")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@ApplicationScoped
@PermitAll
class AuthController @Inject constructor(
    private val userService: UserService
) {

    @POST
    @Path("/login")
    @PermitAll
    fun login(dto: LoginDTO): JwtResponseDTO =
        userService.login(dto)

    @POST
    @Path("/register")
    @PermitAll
    fun register(dto: RegistrationDTO): JwtResponseDTO =
        userService.register(dto)
}