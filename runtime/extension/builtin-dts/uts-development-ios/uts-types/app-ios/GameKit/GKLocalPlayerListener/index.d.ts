/**
 * A protocol that handles events for Game Center players.
 */
export interface GKLocalPlayerListener<GKLocalPlayerListener> extends GKSavedGameListener, NSObjectProtocol, GKTurnBasedEventListener, GKInviteEventListener, GKChallengeListener{
}