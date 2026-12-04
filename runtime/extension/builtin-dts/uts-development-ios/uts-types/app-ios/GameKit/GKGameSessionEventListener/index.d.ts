import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as GameKit from 'GameKit';

/**
 * An event listener that handles game session events.
 */
export interface GKGameSessionEventListener<GKGameSessionEventListener> extends NSObjectProtocol{
    /**
     * Tells the listener data was saved by a player.
     * @paramLabel _
     * @paramLabel didAdd
     */
    session<GKGameSessionEventListener>(param1: GameKit.GKGameSession, didAdd: GameKit.GKCloudPlayer): void;
    /**
     * Tells the listener data was saved by a player.
     * @paramLabel _
     * @paramLabel didRemove
     */
    session<GKGameSessionEventListener>(param1: GameKit.GKGameSession, didRemove: GameKit.GKCloudPlayer): void;
    /**
     * Tells the listener data was saved by a player.
     * @paramLabel _
     * @paramLabel player
     * @paramLabel didChange
     */
    session<GKGameSessionEventListener>(param1: GameKit.GKGameSession, player: GameKit.GKCloudPlayer, didChange: GameKit.GKConnectionState): void;
    /**
     * Tells the listener data was saved by a player.
     * @paramLabel _
     * @paramLabel player
     * @paramLabel didSave
     */
    session<GKGameSessionEventListener>(param1: GameKit.GKGameSession, player: GameKit.GKCloudPlayer, didSave: Foundation.Data): void;
    /**
     * Tells the listener data was saved by a player.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel from
     */
    session<GKGameSessionEventListener>(param1: GameKit.GKGameSession, didReceive: Foundation.Data, from: GameKit.GKCloudPlayer): void;
    /**
     * Tells the listener data was saved by a player.
     * @paramLabel _
     * @paramLabel didReceiveMessage
     * @paramLabel with
     * @paramLabel from
     */
    session<GKGameSessionEventListener>(param1: GameKit.GKGameSession, didReceiveMessage: Swift.String, _with: Foundation.Data, from: GameKit.GKCloudPlayer): void;
}