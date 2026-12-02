package kr.ac.kumoh.s2025115347.backend.controller

import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import kr.ac.kumoh.s2025115347.backend.dto.CreatePlayerRequest
import kr.ac.kumoh.s2025115347.backend.dto.PlayerResponse
import kr.ac.kumoh.s2025115347.backend.dto.UpdatePlayerRequest
import kr.ac.kumoh.s2025115347.backend.service.PlayerService
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.util.*

@Tag(name = "Players", description = "EPL 선수 평가 API")
@RestController
@RequestMapping("/api/v1/players")
class PlayerController(
    private val playerService: PlayerService
) {
    @Operation(summary = "선수 등록")
    @PostMapping
    fun createPlayer(
        @Valid @RequestBody request: CreatePlayerRequest
    ): ResponseEntity<PlayerResponse> =
        ResponseEntity.status(HttpStatus.CREATED).body(playerService.createPlayer(request))

    @Operation(summary = "선수 조회")
    @GetMapping("/{id}")
    fun getPlayer(@PathVariable id: UUID): ResponseEntity<PlayerResponse> =
        ResponseEntity.ok(playerService.getPlayer(id))

    @Operation(summary = "전체 조회")
    @GetMapping
    fun getAllPlayers(): ResponseEntity<List<PlayerResponse>> =
        ResponseEntity.ok(playerService.getAllPlayers())

    @Operation(summary = "선수 수정")
    @PutMapping("/{id}")
    fun updatePlayer(
        @PathVariable id: UUID,
        @Valid @RequestBody request: UpdatePlayerRequest
    ): ResponseEntity<PlayerResponse> =
        ResponseEntity.ok(playerService.updatePlayer(id, request))

    @Operation(summary = "선수 삭제")
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    fun deletePlayer(@PathVariable id: UUID) {
        playerService.deletePlayer(id)
    }
}