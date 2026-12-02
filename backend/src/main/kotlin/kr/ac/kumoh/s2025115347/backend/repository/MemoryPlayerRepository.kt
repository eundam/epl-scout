package kr.ac.kumoh.s2025115347.backend.repository

import kr.ac.kumoh.s2025115347.backend.domain.Player
import org.springframework.context.annotation.Profile
import org.springframework.stereotype.Repository
import java.util.*
import java.util.concurrent.ConcurrentHashMap

@Repository
@Profile("memory")
class MemoryPlayerRepository : PlayerRepository {
    private val store = ConcurrentHashMap<UUID, Player>()

    override fun save(player: Player): Player {
        store[player.id] = player
        return player
    }

    override fun findById(id: UUID): Player? = store[id]

    override fun findAll(): List<Player> =
        store.values.sortedByDescending { it.createdAt }

    override fun findAllByUserId(userId: UUID): List<Player> =
        store.values
            .filter { it.userId == userId }
            .sortedByDescending { it.createdAt }

    override fun deleteById(id: UUID): Boolean = store.remove(id) != null
}