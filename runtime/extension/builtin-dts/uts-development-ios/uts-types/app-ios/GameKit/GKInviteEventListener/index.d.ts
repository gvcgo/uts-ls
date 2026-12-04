import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * A protocol that handles invite events from Game Center.
 */
export interface GKInviteEventListener<GKInviteEventListener>{
    /**
     * Handles the event when the local player sends other players an invitation to join a match.
     * @paramLabel _
     * @paramLabel didAccept
     */
    player<GKInviteEventListener>(param1: GameKit.GKPlayer, didAccept: GameKit.GKInvite): void;
    /**
     * Handles the event when the local player sends other players an invitation to join a match.
     * @paramLabel _
     * @paramLabel didRequestMatchWithRecipients
     */
    player<GKInviteEventListener>(param1: GameKit.GKPlayer, didRequestMatchWithRecipients: GameKit.GKPlayer[]): void;
    /**
     * Handles the event when the local player sends other players an invitation to join a match.
     * @paramLabel _
     * @paramLabel didRequestMatchWithPlayers
     */
    player<GKInviteEventListener>(param1: GameKit.GKPlayer, didRequestMatchWithPlayers: Swift.String[]): void;
}