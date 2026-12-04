import * as GameplayKit from 'GameplayKit';

/**
 * A general interface for objects that provide artificial intelligence for use in turn-based (and similar) games.
 */
export interface GKStrategist<GKStrategist> extends NSObjectProtocol{
    /**
     * The model representing the current state of the game.
     */
    gameModel: GameplayKit.GKGameModel
    /**
     * A randomizer object to be used when the strategist randomly selects a move.
     */
    randomSource: GameplayKit.GKRandom
    /**
     * Computes and returns the best possible move for the current player.
     */
    bestMoveForActivePlayer<GKStrategist>(): GameplayKit.GKGameModelUpdate;
}