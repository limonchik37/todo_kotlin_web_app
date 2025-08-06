package fit.cvut.cz.model.mapper

import fit.cvut.cz.model.Role
import fit.cvut.cz.model.dto.UserDTO
import fit.cvut.cz.model.entity.User
import java.util.*
import java.util.stream.Collectors

class UserMapper {

    companion object {
        fun toDto(user: User): UserDTO {
            val dto = UserDTO()
            dto.id = user.id
            dto.username = user.username
            dto.email = user.email
            dto.photoUrl = user.photoUrl
            dto.password = user.password
            dto.role = user.role
            dto.topicIds = user.topics.stream()
                .map { it.id }
                .filter { it != null }
                .map { it!! }
                .collect(Collectors.toCollection { ArrayList<Long>() })

            return dto
        }

        fun toEntity(dto: UserDTO): User {
            val user = User()
            user.id = dto.id
            user.username = dto.username

            user.photoUrl = dto.photoUrl
            user.email = dto.email
            user.password = dto.password
            user.role = dto.role ?: Role.USER
            return user
        }
    }
}