import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * The protocol that handles turn-based and data-exchange events between participants in a match.
 */
export interface GKTurnBasedEventListener<GKTurnBasedEventListener>{
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel didRequestMatchWithOtherPlayers
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, didRequestMatchWithOtherPlayers: GameKit.GKPlayer[]): void;
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel receivedTurnEventFor
     * @paramLabel didBecomeActive
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, receivedTurnEventFor: GameKit.GKTurnBasedMatch, didBecomeActive: Swift.Bool): void;
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel matchEnded
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, matchEnded: GameKit.GKTurnBasedMatch): void;
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel receivedExchangeRequest
     * @paramLabel for
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, receivedExchangeRequest: GameKit.GKTurnBasedExchange, _for: GameKit.GKTurnBasedMatch): void;
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel receivedExchangeCancellation
     * @paramLabel for
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, receivedExchangeCancellation: GameKit.GKTurnBasedExchange, _for: GameKit.GKTurnBasedMatch): void;
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel receivedExchangeReplies
     * @paramLabel forCompletedExchange
     * @paramLabel for
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, receivedExchangeReplies: GameKit.GKTurnBasedExchangeReply[], forCompletedExchange: GameKit.GKTurnBasedExchange, _for: GameKit.GKTurnBasedMatch): void;
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel wantsToQuitMatch
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, wantsToQuitMatch: GameKit.GKTurnBasedMatch): void;
    /**
     * Handles when the sender cancels an exchange request they intiated.
     * @paramLabel _
     * @paramLabel didRequestMatchWithPlayers
     */
    player<GKTurnBasedEventListener>(param1: GameKit.GKPlayer, didRequestMatchWithPlayers: Swift.String[]): void;
}