package kr.ac.kumoh.s2025115347.backend.repository

import kr.ac.kumoh.s2025115347.backend.domain.Player
import org.springframework.context.annotation.Profile
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.*

interface SpringDataPlayerRepository : JpaRepository<Player, UUID> {
    fun findAllByOrderByCreatedAtDesc(): List<Player>
    fun findAllByUserIdOrderByCreatedAtDesc(userId: UUID): List<Player>
}

@Repository
@Profile("h2", "supabase")
class JpaPlayerRepository(
    private val jpaRepository: SpringDataPlayerRepository
) : PlayerRepository {

    override fun save(player: Player): Player =
        jpaRepository.save(player)

    override fun findById(id: UUID): Player? =
        jpaRepository.findById(id).orElse(null)

    override fun findAll(): List<Player> =
        jpaRepository.findAllByOrderByCreatedAtDesc()

    override fun findAllByUserId(userId: UUID): List<Player> =
        jpaRepository.findAllByUserIdOrderByCreatedAtDesc(userId)

    override fun deleteById(id: UUID): Boolean {
        if (!jpaRepository.existsById(id)) return false
        jpaRepository.deleteById(id)
        return true
    }
}