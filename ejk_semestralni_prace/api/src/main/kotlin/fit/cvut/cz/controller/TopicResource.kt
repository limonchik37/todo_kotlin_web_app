package fit.cvut.cz.controller

import fit.cvut.cz.model.dto.TopicDTO
import fit.cvut.cz.model.dto.tmpTopicDTO
import fit.cvut.cz.security.JwtAuthentication
import fit.cvut.cz.security.SecurityContextConstants
import fit.cvut.cz.service.TopicService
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

@Path("/api/topics")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@ApplicationScoped
@RolesAllowed("USER", "ADMIN")
class TopicResource @Inject constructor(
    private val topicService: TopicService
) {
//    @GET
//    fun getAll(): List<TopicDTO> = topicService.getAll()

    @Inject
    lateinit var identity: SecurityIdentity


    @GET
    fun getAll(): List<TopicDTO> {
        val auth = (identity
            .getAttribute(SecurityContextConstants.AUTHENTICATION_PROPERTY)
                as? JwtAuthentication)
            ?: throw IllegalStateException("User not authenticated")

        val userId = auth.userId
            ?: throw IllegalStateException("User ID missing")

        return topicService.getAll(userId)
    }

    @GET
    @Path("/{id}")
    fun getById(@PathParam("id") id: Long): TopicDTO =
        topicService.getById(id)

    @POST
    fun create(tmpDto: tmpTopicDTO): Response {
        val auth = (identity
            .getAttribute(SecurityContextConstants.AUTHENTICATION_PROPERTY)
                as? JwtAuthentication)
            ?: throw IllegalStateException("User not authenticated")

        val userId = auth.userId
            ?: throw IllegalStateException("User ID missing")
        val dto = TopicDTO()
        dto.id = tmpDto.id
        dto.photoUrl = tmpDto.photoUrl
        dto.name = tmpDto.name
        dto.taskIds = tmpDto.taskIds;
        dto.ownerId = userId;
        val created = topicService.create(dto)
        return Response.status(Response.Status.CREATED)
            .entity(created)
            .build()
    }

    @PUT
    @Path("/{id}")
    fun update(@PathParam("id") id: Long, dto: TopicDTO): TopicDTO =
        topicService.update(id, dto)

    @DELETE
    @Path("/{id}")
    fun delete(@PathParam("id") id: Long): Response {
        topicService.delete(id)
        return Response.status(Response.Status.NO_CONTENT).build()
    }
}