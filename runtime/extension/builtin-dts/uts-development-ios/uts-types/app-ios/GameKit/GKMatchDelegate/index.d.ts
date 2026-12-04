import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as GameKit from 'GameKit';

/**
 * An object that receives connection status and data transmitted in a multiplayer game.
 */
export interface GKMatchDelegate<GKMatchDelegate> extends NSObjectProtocol{
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel fromRemotePlayer
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, didReceive: Foundation.Data, fromRemotePlayer: GameKit.GKPlayer): void;
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel forRecipient
     * @paramLabel fromRemotePlayer
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, didReceive: Foundation.Data, forRecipient: GameKit.GKPlayer, fromRemotePlayer: GameKit.GKPlayer): void;
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel player
     * @paramLabel didChange
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, player: GameKit.GKPlayer, didChange: GameKit.GKPlayerConnectionState): void;
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, didFailWithError: Error): void;
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel shouldReinviteDisconnectedPlayer
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, shouldReinviteDisconnectedPlayer: GameKit.GKPlayer): Swift.Bool;
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel fromPlayer
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, didReceive: Foundation.Data, fromPlayer: Swift.String): void;
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel player
     * @paramLabel didChange
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, player: Swift.String, didChange: GameKit.GKPlayerConnectionState): void;
    /**
     * Handles when a player disconnects from a two-player match.
     * @paramLabel _
     * @paramLabel shouldReinvitePlayer
     */
    match<GKMatchDelegate>(param1: GameKit.GKMatch, shouldReinvitePlayer: Swift.String): Swift.Bool;
}