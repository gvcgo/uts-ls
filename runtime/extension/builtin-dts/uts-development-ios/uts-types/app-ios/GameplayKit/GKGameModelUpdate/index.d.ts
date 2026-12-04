import * as Swift from 'Swift';

/**
 * Implement this protocol to describe a move in your turn-based game so that a strategist object can plan game moves.
 */
export interface GKGameModelUpdate<GKGameModelUpdate> extends NSObjectProtocol{
    /**
     * A value assigned and read by GameplayKit to rate the desirability of a move in your game.
     */
    value: Swift.Int
}