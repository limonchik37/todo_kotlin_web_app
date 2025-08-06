package fit.cvut.cz.model.entity

import fit.cvut.cz.model.BaseEntity
import fit.cvut.cz.model.Role
import jakarta.persistence.CascadeType
import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.EnumType
import jakarta.persistence.Enumerated
import jakarta.persistence.OneToMany
import jakarta.persistence.Table
import lombok.AllArgsConstructor
import lombok.Getter
import lombok.NoArgsConstructor
import lombok.Setter
import lombok.experimental.SuperBuilder
import java.util.*


@Entity
@Table(name = "user_account")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@SuperBuilder
class User : BaseEntity() {

    @Column(name = "username", nullable = false)
    var username: String? = null

    @Column(name = "photourl", nullable = true)
    var photoUrl: String? = null

    @Column(name = "email", nullable = false)
    var email: String? = null

    @Column(name = "password", nullable = false)
    var password: String? = null

    @Column(name = "role", nullable = false)
    @Enumerated(EnumType.STRING)
    var role: Role? = null

    @OneToMany(
        mappedBy = "owner",
        cascade = [CascadeType.ALL],
        orphanRemoval = true
    )
    var topics: MutableList<Topic> = ArrayList()
}