package fit.cvut.cz.model.repository

import fit.cvut.cz.model.entity.Task
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.persistence.EntityManager
import jakarta.transaction.Transactional

@ApplicationScoped
open class TaskRepository {
    @Inject
    lateinit var em: EntityManager

    fun findByTopicId(topicId: Long): List<Task> =
        em.createQuery(
            "SELECT t FROM Task t WHERE t.topic.id = :topicId",
            Task::class.java
        )
            .setParameter("topicId", topicId)
            .resultList

    fun findById(id: Long): Task? =
        em.find(Task::class.java, id)

    @Transactional
    fun create(task: Task): Task {
        em.persist(task)
        return task
    }

    @Transactional
    fun update(task: Task): Task =
        em.merge(task)

    @Transactional
    fun delete(id: Long) {
        findById(id)?.let { em.remove(it) }
    }
}
