package fit.cvut.cz.model.repository

import fit.cvut.cz.model.entity.User
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.persistence.EntityManager
import jakarta.persistence.NoResultException
import jakarta.transaction.Transactional
import java.util.*

@ApplicationScoped
open class UserRepository {
    @Inject
    lateinit var em: EntityManager

    fun findById(id: Long): User? =
        em.find(User::class.java, id)

    fun findAll(): List<User> =
        em.createQuery("SELECT u FROM User u", User::class.java)
            .resultList

    @Transactional
    fun create(user: User): User {
        em.persist(user)
        return user
    }

    @Transactional
    fun update(user: User): User =
        em.merge(user)

    @Transactional
    fun delete(id: Long) {
        findById(id)?.let { em.remove(it) }
    }

    fun findByEmail(email: String): Optional<User> = try {
        Optional.of(
            em.createQuery(
                "SELECT u FROM User u WHERE u.email = :email",
                User::class.java
            )
                .setParameter("email", email)
                .singleResult
        )
    } catch (e: NoResultException) {
        Optional.empty()
    }

    fun existsByEmail(email: String): Boolean =
        em.createQuery(
            "SELECT count(u) > 0 FROM User u WHERE u.email = :email",
            Boolean::class.java
        )
            .setParameter("email", email)
            .singleResult
}
