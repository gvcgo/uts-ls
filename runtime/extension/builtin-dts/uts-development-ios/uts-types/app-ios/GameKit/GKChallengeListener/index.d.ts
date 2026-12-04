import * as GameKit from 'GameKit';

/**
 * An object that responds to challenge events.
 */
export interface GKChallengeListener<GKChallengeListener> extends NSObjectProtocol{
    /**
     * Handles when a friend completes a challenge that the local player issues.
     * @paramLabel _
     * @paramLabel wantsToPlay
     */
    player<GKChallengeListener>(param1: GameKit.GKPlayer, wantsToPlay: GameKit.GKChallenge): void;
    /**
     * Handles when a friend completes a challenge that the local player issues.
     * @paramLabel _
     * @paramLabel didReceive
     */
    player<GKChallengeListener>(param1: GameKit.GKPlayer, didReceive: GameKit.GKChallenge): void;
    /**
     * Handles when a friend completes a challenge that the local player issues.
     * @paramLabel _
     * @paramLabel didComplete
     * @paramLabel issuedByFriend
     */
    player<GKChallengeListener>(param1: GameKit.GKPlayer, didComplete: GameKit.GKChallenge, issuedByFriend: GameKit.GKPlayer): void;
    /**
     * Handles when a friend completes a challenge that the local player issues.
     * @paramLabel _
     * @paramLabel issuedChallengeWasCompleted
     * @paramLabel byFriend
     */
    player<GKChallengeListener>(param1: GameKit.GKPlayer, issuedChallengeWasCompleted: GameKit.GKChallenge, byFriend: GameKit.GKPlayer): void;
}