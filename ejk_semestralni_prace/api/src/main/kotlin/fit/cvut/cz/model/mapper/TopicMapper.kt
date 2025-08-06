package fit.cvut.cz.model.mapper

import fit.cvut.cz.model.dto.TopicDTO
import fit.cvut.cz.model.entity.Topic
import java.util.*
import java.util.stream.Collectors

class TopicMapper {

    companion object {
        fun toDto(topic: Topic): TopicDTO {
            val dto = TopicDTO()
            dto.id = topic.id
            dto.name = topic.name
            dto.ownerId = topic.owner?.id
            dto.photoUrl = topic.photoUrl
            dto.taskIds = topic.tasks.stream()
                .map { it.id }
                .filter { it != null }
                .map { it!! }
                .collect(Collectors.toCollection { ArrayList<Long>() })

            return dto
        }

        fun toEntity(dto: TopicDTO): Topic {
            val topic = Topic()
            topic.id = dto.id
            topic.name = dto.name
            topic.photoUrl = dto.photoUrl
            return topic
        }
    }
}