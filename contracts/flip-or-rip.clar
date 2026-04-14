;; FlipOrRip Game Contract
;; A simple coin flip betting game on the Stacks blockchain.

;; Errors
(define-constant err-invalid-bet (err u100))
(define-constant err-insufficient-funds (err u101))
(define-constant err-contract-empty (err u102))

;; Constants
(define-constant contract-owner tx-sender)
(define-constant min-bet u500000)      ;; 0.5 STX
(define-constant max-bet u10000000)    ;; 10 STX

;; Maps
(define-map player-stats
    principal
    {
        wins: uint,
        losses: uint,
        biggest-win: uint,
        streak: uint
    }
)

;; Variables
(define-data-var total-flips uint u0)
(define-data-var total-wagered uint u0)
(define-data-var biggest-win-ever uint u0)

;; Fund the contract so it can pay winners
(define-public (fund-contract (amount uint))
    (stx-transfer? amount tx-sender (as-contract tx-sender))
)

;; Read-only: Get game stats
(define-read-only (get-global-stats)
    {
        total-flips: (var-get total-flips),
        total-wagered: (var-get total-wagered),
        biggest-win-ever: (var-get biggest-win-ever),
        contract-balance: (stx-get-balance (as-contract tx-sender))
    }
)

;; Read-only: Get player stats
(define-read-only (get-leaderboard (player principal))
    (default-to 
        { wins: u0, losses: u0, biggest-win: u0, streak: u0 }
        (map-get? player-stats player)
    )
)

;; Pseudo-random odd/even parity based on previous block time and amount
(define-private (get-random-bool (amount uint))
    (let (
        (prev-time (unwrap-panic (get-stacks-block-info? time (- block-height u1))))
    )
        ;; Simple parity check based on time + amount + height
        (is-eq (mod (+ (+ prev-time amount) block-height) u2) u0)
    )
)

;; Flip the coin
(define-public (flip-coin (choice bool) (amount uint))
    (let (
        (caller tx-sender)
        (contract-stx (stx-get-balance (as-contract tx-sender)))
        (p-stats (get-leaderboard caller))
        (result (get-random-bool amount))
        (won (is-eq choice result))
        (payout (* amount u2))
        (current-biggest (var-get biggest-win-ever))
    )
        ;; Check bounds
        (asserts! (and (>= amount min-bet) (<= amount max-bet)) err-invalid-bet)
        
        ;; Check contract liquidity on win check (need 2x in pool to pay properly? actually, since user sends 1x and contract sends 2x out, contract needs at least enough to pay out. let's just make sure the contract has `amount` available to match the pool)
        ;; Actually, user pays amount *in* first. So the contract only needs `amount` balance existing to be able to pay `payout` after receiving the user's bet.
        (asserts! (>= contract-stx amount) err-contract-empty)

        ;; Get money from user into contract for their bet
        (try! (stx-transfer? amount caller (as-contract tx-sender)))

        ;; Update global stats
        (var-set total-flips (+ (var-get total-flips) u1))
        (var-set total-wagered (+ (var-get total-wagered) amount))

        (if won
            (begin
                ;; Player wins
                (try! (as-contract (stx-transfer? payout tx-sender caller)))
                
                (if (> payout current-biggest)
                    (var-set biggest-win-ever payout)
                    false
                )

                (map-set player-stats caller {
                    wins: (+ (get wins p-stats) u1),
                    losses: (get losses p-stats),
                    biggest-win: (if (> payout (get biggest-win p-stats)) payout (get biggest-win p-stats)),
                    streak: (+ (get streak p-stats) u1)
                })
                (ok true)
            )
            (begin
                ;; Player loses
                (map-set player-stats caller {
                    wins: (get wins p-stats),
                    losses: (+ (get losses p-stats) u1),
                    biggest-win: (get biggest-win p-stats),
                    streak: u0
                })
                (ok false)
            )
        )
    )
)
