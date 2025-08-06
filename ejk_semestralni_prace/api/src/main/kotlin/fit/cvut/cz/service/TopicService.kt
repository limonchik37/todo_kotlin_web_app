package fit.cvut.cz.service

import fit.cvut.cz.model.dto.TopicDTO
import fit.cvut.cz.model.entity.Topic
import fit.cvut.cz.model.mapper.TopicMapper
import fit.cvut.cz.model.repository.TopicRepository
import fit.cvut.cz.model.repository.UserRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.ws.rs.BadRequestException
import jakarta.ws.rs.NotFoundException

@ApplicationScoped
class TopicService @Inject constructor(
    private val topicRepo: TopicRepository,
    private val userRepo: UserRepository
) {
    fun getAll(id: Long): List<TopicDTO> =
        topicRepo.findByOwnerId(id).map(TopicMapper::toDto)

    fun getById(id: Long): TopicDTO =
        topicRepo.findById(id)
            ?.let(TopicMapper::toDto)
            ?: throw NotFoundException("Topic with id $id not found")

    fun create(dto: TopicDTO): TopicDTO {
        // 1) Загрузить пользователя-владельца
        val owner = userRepo.findById(
            dto.ownerId
                ?: throw BadRequestException("ownerId is required")
        )
            ?: throw NotFoundException("User ${dto.ownerId} not found")

        val entity = Topic().apply {
            name = dto.name
            photoUrl = dto.photoUrl
            this.owner = owner
        }
        val saved = topicRepo.create(entity)
        return TopicMapper.toDto(saved)
    }


    fun update(id: Long, dto: TopicDTO): TopicDTO {
        val existing = topicRepo.findById(id)
            ?: throw NotFoundException("Topic with id $id not found")
        existing.name = dto.name
        existing.photoUrl = dto.photoUrl
        val updated = topicRepo.update(existing)
        return TopicMapper.toDto(updated)
    }

    fun delete(id: Long) {
        topicRepo.delete(id)
    }
}