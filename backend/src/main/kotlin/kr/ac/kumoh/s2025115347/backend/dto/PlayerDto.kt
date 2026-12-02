package kr.ac.kumoh.s2025115347.backend.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Max
import jakarta.validation.constraints.Min
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size
import kr.ac.kumoh.s2025115347.backend.domain.Player
import java.time.OffsetDateTime
import java.util.*

@Schema(description = "선수 등록 요청")
data class CreatePlayerRequest(
    @field:Schema(description = "작성자 ID", example = "550e8400-e29b-41d4-a716-446655440000")
    val userId: UUID,

    @field:NotBlank(message = "선수 이름은 필수입니다.")
    @field:Schema(description = "선수 이름", example = "엘링 홀란")
    val name: String,

    @field:NotBlank(message = "팀은 필수입니다.")
    @field:Schema(description = "소속 팀", example = "맨체스터 시티")
    val team: String,

    @field:NotBlank(message = "포지션은 필수입니다.")
    @field:Schema(description = "포지션 (FW, MF, DF, GK)", example = "FW")
    val position: String,

    @field:Min(1) @field:Max(5)
    @field:Schema(description = "평점 (1~5)", example = "5")
    val rating: Int,

    @field:NotBlank(message = "평가 내용은 필수입니다.")
    @field:Schema(description = "스카우팅 리포트", example = "25-26 시즌 27골로 득점왕.")
    val report: String,

    @field:Size(max = 500)
    @field:Schema(description = "이미지 경로 또는 URL", example = "/players/haaland.png")
    val imageUrl: String? = null
) {
    fun toEntity() = Player(
        userId = userId,
        name = name,
        team = team,
        position = position,
        rating = rating,
        report = report,
        imageUrl = imageUrl
    )
}

@Schema(description = "선수 수정 요청")
data class UpdatePlayerRequest(
    @field:NotBlank
    @field:Schema(example = "브루노 페르난데스")
    val name: String,

    @field:NotBlank
    @field:Schema(example = "맨체스터 유나이티드")
    val team: String,

    @field:NotBlank
    @field:Schema(example = "MF")
    val position: String,

    @field:Min(1) @field:Max(5)
    @field:Schema(example = "5")
    val rating: Int,

    @field:NotBlank
    @field:Schema(example = "21도움으로 리그 도움 신기록.")
    val report: String,

    @field:Size(max = 500)
    @field:Schema(example = "/players/bruno.png")
    val imageUrl: String? = null
)

@Schema(description = "선수 응답")
data class PlayerResponse(
    val id: UUID,
    val createdAt: OffsetDateTime,
    val userId: UUID,
    val name: String,
    val team: String,
    val position: String,
    val rating: Int,
    val report: String,
    val imageUrl: String?
) {
    companion object {
        fun from(player: Player) = PlayerResponse(
            id = player.id,
            createdAt = player.createdAt,
            userId = player.userId,
            name = player.name,
            team = player.team,
            position = player.position,
            rating = player.rating,
            report = player.report,
            imageUrl = player.imageUrl
        )
    }
}