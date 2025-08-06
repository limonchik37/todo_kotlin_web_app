package fit.cvut.cz.model.entity

import fit.cvut.cz.model.BaseEntity
import jakarta.persistence.*
import lombok.*
import java.time.LocalDateTime
import lombok.experimental.SuperBuilder
import java.util.*


@Entity
@Table(name = "topic")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@SuperBuilder
class Topic : BaseEntity() {

    @Column(name = "name", nullable = false, unique = true)
    var name: String? = null

    @ManyToOne
    @JoinColumn(name = "owner_id", nullable = false)
    var owner: User? = null

    @Column(name = "photourl", nullable = true)
    var photoUrl: String? = null

    @OneToMany(
        mappedBy = "topic",
        cascade = [CascadeType.ALL],
        orphanRemoval = true
    )
    var tasks: MutableList<Task> = ArrayList();
}