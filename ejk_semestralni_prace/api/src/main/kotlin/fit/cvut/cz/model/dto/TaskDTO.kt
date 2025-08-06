package fit.cvut.cz.model.dto

import fit.cvut.cz.model.entity.TaskStatus
import jakarta.validation.constraints.NotBlank
import lombok.AllArgsConstructor
import lombok.Builder
import lombok.Getter
import lombok.NoArgsConstructor
import lombok.Setter
import java.time.LocalDate
import java.time.LocalDateTime

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
class TaskDTO {
    var id: Long? = null
    @NotBlank(message = "Name cannot be blank")
    var name: String? = null
    var description: String? = null
    var photoUrl: String? = null
    var status: TaskStatus? = TaskStatus.TODO
    var dueDate: LocalDate? = null
    var topicId: Long? = null
}