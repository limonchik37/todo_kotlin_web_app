package fit.cvut.cz.model.dto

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
class TopicDTO {
    var id: Long? = null
    @NotBlank(message = "Topic name cannot be blank")
    var name: String? = null
    var photoUrl: String? = null
    var ownerId: Long? = null
    var taskIds: MutableList<Long> = ArrayList()
}