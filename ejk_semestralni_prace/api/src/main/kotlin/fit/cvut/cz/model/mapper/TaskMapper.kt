package fit.cvut.cz.model.mapper

import fit.cvut.cz.model.dto.TaskDTO
import fit.cvut.cz.model.entity.Task
import fit.cvut.cz.model.entity.TaskStatus

class TaskMapper {

    companion object {
        fun toDto(task: Task): TaskDTO {
            val dto = TaskDTO()
            dto.id = task.id
            dto.name = task.name
            dto.description = task.description
            dto.status = task.status
            dto.dueDate = task.dueDate
            dto.photoUrl = task.photoUrl
            dto.topicId = task.topic?.id
            return dto
        }

        fun toEntity(dto: TaskDTO): Task {
            val task = Task()
            task.id = dto.id
            task.name = dto.name
            task.description = dto.description
            task.status = dto.status ?: TaskStatus.TODO
            task.photoUrl = dto.photoUrl
            task.dueDate = dto.dueDate
            return task
        }
    }
}