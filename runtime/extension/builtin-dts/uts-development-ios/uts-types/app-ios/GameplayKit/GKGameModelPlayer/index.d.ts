import * as Swift from 'Swift';

/**
 * Implement this protocol to describe a player in your turn-based game so that a strategist object can plan game moves.
 */
export interface GKGameModelPlayer<GKGameModelPlayer> extends NSObjectProtocol{
    /**
     * A number uniquely identifying the player.
     */
    playerId: Swift.Int
}