import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An object that handles when the status of matchmaking changes.
 */
export interface GKMatchmakerViewControllerDelegate<GKMatchmakerViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Handles when a player cancels a request to find players for a match.
     * @paramLabel _
     */
    matchmakerViewControllerWasCancelled<GKMatchmakerViewControllerDelegate>(param1: GameKit.GKMatchmakerViewController): void;
    /**
     * Called when a player in a hosted match accepts the invitation.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    matchmakerViewController<GKMatchmakerViewControllerDelegate>(param1: GameKit.GKMatchmakerViewController, didFailWithError: Error): void;
    /**
     * Called when a player in a hosted match accepts the invitation.
     * @paramLabel _
     * @paramLabel didFind
     */
    matchmakerViewController<GKMatchmakerViewControllerDelegate>(param1: GameKit.GKMatchmakerViewController, didFind: GameKit.GKMatch): void;
    /**
     * Called when a player in a hosted match accepts the invitation.
     * @paramLabel _
     * @paramLabel didFindHostedPlayers
     */
    matchmakerViewController<GKMatchmakerViewControllerDelegate>(param1: GameKit.GKMatchmakerViewController, didFindHostedPlayers: GameKit.GKPlayer[]): void;
    /**
     * Called when a player in a hosted match accepts the invitation.
     * @paramLabel _
     * @paramLabel hostedPlayerDidAccept
     */
    matchmakerViewController<GKMatchmakerViewControllerDelegate>(param1: GameKit.GKMatchmakerViewController, hostedPlayerDidAccept: GameKit.GKPlayer): void;
    /**
     * Called when a player in a hosted match accepts the invitation.
     * @paramLabel _
     * @paramLabel didFindPlayers
     */
    matchmakerViewController<GKMatchmakerViewControllerDelegate>(param1: GameKit.GKMatchmakerViewController, didFindPlayers: Swift.String[]): void;
    /**
     * Called when a player in a hosted match accepts the invitation.
     * @paramLabel _
     * @paramLabel didReceiveAcceptFromHostedPlayer
     */
    matchmakerViewController<GKMatchmakerViewControllerDelegate>(param1: GameKit.GKMatchmakerViewController, didReceiveAcceptFromHostedPlayer: Swift.String): void;
}