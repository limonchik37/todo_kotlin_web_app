package fit.cvut.cz.model.repository

import fit.cvut.cz.model.entity.Topic
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.persistence.EntityManager
import jakarta.transaction.Transactional

@ApplicationScoped
open class TopicRepository {
    @Inject
    lateinit var em: EntityManager

    fun findAll(): List<Topic> =
        em.createQuery("SELECT t FROM Topic t", Topic::class.java)
            .resultList

    fun findById(id: Long): Topic? =
        em.find(Topic::class.java, id)

    @Transactional
    fun create(topic: Topic): Topic {
        em.persist(topic)
        return topic
    }

    @Transactional
    fun update(topic: Topic): Topic =
        em.merge(topic)

    @Transactional
    fun delete(id: Long) {
        findById(id)?.let { em.remove(it) }
    }

    fun findByOwnerId(ownerId: Long): List<Topic> =
        em.createQuery(
            "SELECT t FROM Topic t WHERE t.owner.id = :ownerId",
            Topic::class.java
        )
            .setParameter("ownerId", ownerId)
            .resultList
}
