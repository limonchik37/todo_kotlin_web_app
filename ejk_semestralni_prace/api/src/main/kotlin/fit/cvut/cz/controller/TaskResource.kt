package fit.cvut.cz.controller

import fit.cvut.cz.model.dto.TaskDTO
import fit.cvut.cz.service.TaskService
import io.quarkus.security.Authenticated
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
import org.jboss.resteasy.reactive.ResponseStatus

@Path("/api/topics/{topicId}/tasks")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@ApplicationScoped
@RolesAllowed("USER", "ADMIN")
class TaskResource @Inject constructor(
    private val taskService: TaskService
) {
    @GET
    fun getByTopic(@PathParam("topicId") topicId: Long): List<TaskDTO> =
        taskService.getByTopic(topicId)

    @GET
    @Path("/{id}")
    fun getById(@PathParam("id") id: Long): TaskDTO =
        taskService.getById(id)

    @POST
    fun create(@PathParam("topicId") topicId: Long, dto: TaskDTO): Response {
        val created = taskService.create(topicId, dto)
        return Response.status(Response.Status.CREATED)
            .entity(created)
            .build()
    }

    @PUT
    @Path("/{id}")
    fun update(@PathParam("id") id: Long, dto: TaskDTO): TaskDTO =
        taskService.update(id, dto)

    @DELETE
    @Path("/{id}")
    fun delete(@PathParam("id") id: Long):Response {
        taskService.delete(id)
        return Response.status(Response.Status.NO_CONTENT).build()
    }
}