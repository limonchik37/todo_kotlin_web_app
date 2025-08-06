package fit.cvut.cz.model.dto

import fit.cvut.cz.model.Role
import jakarta.validation.constraints.NotBlank
import lombok.AllArgsConstructor
import lombok.Builder
import lombok.Getter
import lombok.NoArgsConstructor
import lombok.Setter
import java.util.*


@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
class UserDTO {
    var id: Long? = null
    @NotBlank(message = "Username cannot be blank")
    var username: String? = null
    var photoUrl: String? = null
    var email: String? = null
    @NotBlank(message = "Password cannot be blank")
    var password: String? = null
    var role: Role? = null
    var topicIds: MutableList<Long> = ArrayList()
}