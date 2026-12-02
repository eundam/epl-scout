package kr.ac.kumoh.s2025115347.backend.config

import kr.ac.kumoh.s2025115347.backend.domain.Player
import kr.ac.kumoh.s2025115347.backend.repository.PlayerRepository
import org.springframework.boot.ApplicationRunner
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.context.annotation.Profile
import java.util.*

@Configuration
@Profile("memory", "h2")
class DataInitializer {

    @Bean
    fun initData(playerRepository: PlayerRepository) = ApplicationRunner {
        if (playerRepository.findAll().isNotEmpty()) return@ApplicationRunner

        val u = UUID.fromString("550e8400-e29b-41d4-a716-446655440000")

        val initialPlayers = listOf(
            Player(userId = u, name = "엘링 홀란", team = "맨체스터 시티", position = "FW", rating = 5, report = "27골로 득점왕. 박스 안 결정력은 리그 최고."),
            Player(userId = u, name = "브루노 페르난데스", team = "맨체스터 유나이티드", position = "MF", rating = 5, report = "21도움으로 리그 단일 시즌 도움 신기록 달성."),
            Player(userId = u, name = "부카요 사카", team = "아스널", position = "FW", rating = 5, report = "우승팀 아스널의 오른쪽 윙. 돌파와 크로스가 꾸준함."),
            Player(userId = u, name = "데클런 라이스", team = "아스널", position = "MF", rating = 5, report = "중원 장악력과 활동량으로 우승을 뒷받침."),
            Player(userId = u, name = "윌리엄 살리바", team = "아스널", position = "DF", rating = 5, report = "빠른 발과 안정된 수비로 최고 수준의 센터백."),
            Player(userId = u, name = "다비드 라야", team = "아스널", position = "GK", rating = 5, report = "19경기 클린시트로 이 부문 1위."),
            Player(userId = u, name = "마르틴 외데고르", team = "아스널", position = "MF", rating = 4, report = "패스 연결과 공간 창출로 공격을 조율."),
            Player(userId = u, name = "모하메드 살라", team = "리버풀", position = "FW", rating = 4, report = "7도움을 기록. 여전히 위협적인 오른발 마무리."),
            Player(userId = u, name = "피르힐 판데이크", team = "리버풀", position = "DF", rating = 4, report = "유일하게 한 경기도 빠짐없이 뛴 필드 플레이어."),
            Player(userId = u, name = "도미닉 소보슬러이", team = "리버풀", position = "MF", rating = 4, report = "7도움과 강한 중거리 슛으로 공격에 기여."),
            Player(userId = u, name = "라얀 셰르키", team = "맨체스터 시티", position = "MF", rating = 4, report = "12도움으로 리그 도움 2위. 창의적인 플레이메이커."),
            Player(userId = u, name = "앙투안 세메뇨", team = "맨체스터 시티", position = "FW", rating = 4, report = "힘과 속도를 겸비한 윙어형 공격수."),
            Player(userId = u, name = "잔루이지 돈나룸마", team = "맨체스터 시티", position = "GK", rating = 4, report = "프리미어리그 첫 시즌에 15경기 클린시트."),
            Player(userId = u, name = "콜 파머", team = "첼시", position = "MF", rating = 4, report = "침착한 마무리와 창의적인 패스가 강점."),
            Player(userId = u, name = "주앙 페드루", team = "첼시", position = "FW", rating = 4, report = "박스 안 움직임과 연계가 좋은 공격수."),
            Player(userId = u, name = "올리 왓킨스", team = "애스턴 빌라", position = "FW", rating = 4, report = "느린 출발을 딛고 시즌 막판 득점 순위 3위까지 상승."),
            Player(userId = u, name = "모건 깁스화이트", team = "노팅엄 포레스트", position = "MF", rating = 4, report = "15골로 팀의 강등 탈출을 이끈 핵심 선수."),
            Player(userId = u, name = "이고르 티아구", team = "브렌트퍼드", position = "FW", rating = 4, report = "20골이 넘는 득점으로 브렌트퍼드 공격의 중심."),
            Player(userId = u, name = "자로드 보웬", team = "웨스트햄", position = "FW", rating = 3, report = "11도움으로 분전했지만 팀은 강등."),
            Player(userId = u, name = "모하메드 쿠두스", team = "토트넘", position = "MF", rating = 3, report = "드리블 돌파가 강점이지만 기복이 있었음.")
        )

        initialPlayers.forEach { playerRepository.save(it) }
    }
}