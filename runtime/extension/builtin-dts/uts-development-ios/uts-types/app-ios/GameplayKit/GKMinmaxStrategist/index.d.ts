import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * An AI that chooses moves in turn-based games using a 
 strategy.
 */
export class GKMinmaxStrategist extends ObjectiveC.NSObject{
    /**
     * The number of future turns for the strategist to consider when planning moves.
     */
    maxLookAheadDepth: Swift.Int
    /**
     * Computes and returns the best possible move for the specified player.
     * @paramLabel for
     */
    bestMove(_for: GameplayKit.GKGameModelPlayer): GameplayKit.GKGameModelUpdate;
    /**
     * Computes several of the best possible moves for the specified player, and returns a move randomly selected from among them. 
     * @paramLabel for
     * @paramLabel fromNumberOfBestMoves
     */
    randomMove(_for: GameplayKit.GKGameModelPlayer, fromNumberOfBestMoves: Swift.Int): GameplayKit.GKGameModelUpdate;
    constructor();
}