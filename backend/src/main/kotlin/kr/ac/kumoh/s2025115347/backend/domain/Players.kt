package kr.ac.kumoh.s2025115347.backend.domain

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.Id
import jakarta.persistence.Table
import java.time.OffsetDateTime
import java.util.*

@Entity
@Table(name = "players")
class Player(
    @Id
    val id: UUID = UUID.randomUUID(),
    val createdAt: OffsetDateTime = OffsetDateTime.now(),
    val userId: UUID,
    var name: String,
    var team: String,
    var position: String,
    var rating: Int,

    @Column(columnDefinition = "TEXT")
    var report: String,


    @Column(length = 500)
    var imageUrl: String? = null
)