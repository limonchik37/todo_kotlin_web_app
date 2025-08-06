package fit.cvut.cz.model.repository

import fit.cvut.cz.model.BaseEntity
import jakarta.enterprise.context.ApplicationScoped
import jakarta.persistence.EntityManager
import jakarta.persistence.PersistenceContext
import jakarta.transaction.Transactional


abstract class BaseEntityRepository<T : BaseEntity>(
    protected val em: EntityManager,
    private val entityClass: Class<T>
) {

    fun findById(id: Long): T? =
        em.find(entityClass, id)

    fun findAll(): List<T> =
        em.createQuery("SELECT e FROM ${entityClass.simpleName} e", entityClass)
            .resultList

    @Transactional
    fun create(entity: T): T {
        em.persist(entity)
        return entity
    }

    @Transactional
    fun update(entity: T): T =
        em.merge(entity)

    @Transactional
    fun delete(id: Long) {
        findById(id)?.let { em.remove(it) }
    }
}