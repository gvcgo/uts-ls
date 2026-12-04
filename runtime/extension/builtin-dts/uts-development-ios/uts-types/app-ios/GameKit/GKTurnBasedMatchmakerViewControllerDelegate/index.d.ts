import * as GameKit from 'GameKit';

/**
 * A protocol that handles when the status of turn-based matchmaking changes.
 */
export interface GKTurnBasedMatchmakerViewControllerDelegate<GKTurnBasedMatchmakerViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Handles when the player dismisses the view controller without inviting players.
     * @paramLabel _
     */
    turnBasedMatchmakerViewControllerWasCancelled<GKTurnBasedMatchmakerViewControllerDelegate>(param1: GameKit.GKTurnBasedMatchmakerViewController): void;
    /**
     * Handles when a player quits the match.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    turnBasedMatchmakerViewController<GKTurnBasedMatchmakerViewControllerDelegate>(param1: GameKit.GKTurnBasedMatchmakerViewController, didFailWithError: Error): void;
    /**
     * Handles when a player quits the match.
     * @paramLabel _
     * @paramLabel didFind
     */
    turnBasedMatchmakerViewController<GKTurnBasedMatchmakerViewControllerDelegate>(param1: GameKit.GKTurnBasedMatchmakerViewController, didFind: GameKit.GKTurnBasedMatch): void;
    /**
     * Handles when a player quits the match.
     * @paramLabel _
     * @paramLabel playerQuitFor
     */
    turnBasedMatchmakerViewController<GKTurnBasedMatchmakerViewControllerDelegate>(param1: GameKit.GKTurnBasedMatchmakerViewController, playerQuitFor: GameKit.GKTurnBasedMatch): void;
}