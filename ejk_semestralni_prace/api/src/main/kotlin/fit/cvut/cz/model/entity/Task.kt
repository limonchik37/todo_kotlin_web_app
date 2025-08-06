package fit.cvut.cz.model.entity

import fit.cvut.cz.model.BaseEntity
import jakarta.persistence.*
import lombok.*
import lombok.experimental.SuperBuilder
import java.time.LocalDate
import java.time.LocalDateTime

@Entity
@Table(name = "task")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@SuperBuilder
class Task : BaseEntity() {

    @Column(name = "name", nullable = false)
    var name: String? = null

    @Column(name = "description", nullable = false)
    var description: String? = null

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    var status: TaskStatus = TaskStatus.TODO

    @Column(name = "photourl", nullable = true)
    var photoUrl: String? = null

    @Column(name = "due_date")
    var dueDate: LocalDate? = null

    @ManyToOne
    @JoinColumn(name = "topic_id", nullable = false)
    var topic: Topic? = null
}