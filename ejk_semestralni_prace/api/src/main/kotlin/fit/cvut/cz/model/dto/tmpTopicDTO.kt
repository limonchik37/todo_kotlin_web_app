package fit.cvut.cz.model.dto

import jakarta.validation.constraints.NotBlank
import lombok.AllArgsConstructor
import lombok.Builder
import lombok.Getter
import lombok.NoArgsConstructor
import lombok.Setter
import java.util.ArrayList

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
class tmpTopicDTO {
    var id: Long? = null
    @NotBlank(message = "Topic name cannot be blank")
    var name: String? = null
    var photoUrl: String? = null
    var taskIds: MutableList<Long> = ArrayList()
}