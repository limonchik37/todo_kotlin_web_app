package fit.cvut.cz.service

import fit.cvut.cz.model.dto.TaskDTO
import fit.cvut.cz.model.mapper.TaskMapper
import fit.cvut.cz.model.repository.TaskRepository
import fit.cvut.cz.model.repository.TopicRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.ws.rs.NotFoundException

@ApplicationScoped
class TaskService @Inject constructor(
    private val taskRepo: TaskRepository,
    private val topicRepo: TopicRepository
) {
    fun getByTopic(topicId: Long): List<TaskDTO> =
        taskRepo.findByTopicId(topicId).map(TaskMapper::toDto)

    fun getById(id: Long): TaskDTO =
        taskRepo.findById(id)
            ?.let(TaskMapper::toDto)
            ?: throw NotFoundException("Task with id $id not found")

    fun create(topicId: Long, dto: TaskDTO): TaskDTO {
        val topic = topicRepo.findById(topicId)
            ?: throw NotFoundException("Topic with id $topicId not found")
        val entity = TaskMapper.toEntity(dto).apply { this.topic = topic }
        val saved = taskRepo.create(entity)
        return TaskMapper.toDto(saved)
    }

    fun update(id: Long, dto: TaskDTO): TaskDTO {
        val task = taskRepo.findById(id)
            ?: throw NotFoundException("Task with id $id not found")
        task.apply {
            description = dto.description
            status = dto.status ?: status
            dueDate = dto.dueDate
            photoUrl= dto.photoUrl
        }
        val updated = taskRepo.update(task)
        return TaskMapper.toDto(updated)
    }

    fun delete(id: Long) {
        taskRepo.delete(id)
    }
}