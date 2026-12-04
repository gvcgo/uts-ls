import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * Implement this protocol to describe your gameplay model so that a strategist object can plan game moves.
 */
export interface GKGameModel<GKGameModel> extends NSCopying, NSObjectProtocol{
    /**
     * The players currently in the game.
     */
    players: GameplayKit.GKGameModelPlayer[]
    /**
     * The player whose turn it currently is in the game.
     */
    activePlayer: GameplayKit.GKGameModelPlayer
    /**
     * Sets the game model’s internal state to that of the specified game model.
     * @paramLabel _
     */
    setGameModel<GKGameModel>(param1: GameplayKit.GKGameModel): void;
    /**
     * Returns the set of moves available to the specified player.
     * @paramLabel for
     */
    gameModelUpdates<GKGameModel>(_for: GameplayKit.GKGameModelPlayer): GameplayKit.GKGameModelUpdate[];
    /**
     * Updates the internal state of the game model to reflect the specified changes.
     * @paramLabel _
     */
    apply<GKGameModel>(param1: GameplayKit.GKGameModelUpdate): void;
    /**
     * Returns a number rating the desirability of the game model’s current state from the perspective of the specified player.
     * @paramLabel for
     */
    score<GKGameModel>(_for: GameplayKit.GKGameModelPlayer): Swift.Int;
    /**
     * Returns a Boolean value indicating whether the current state of the game model reflects a win for the specified player.
     * @paramLabel for
     */
    isWin<GKGameModel>(_for: GameplayKit.GKGameModelPlayer): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the specified player has lost the game.
     * @paramLabel for
     */
    isLoss<GKGameModel>(_for: GameplayKit.GKGameModelPlayer): Swift.Bool;
    /**
     * Updates the internal state of the game model to remove the effect of the specified changes.
     * @paramLabel _
     */
    unapplyGameModelUpdate<GKGameModel>(param1: GameplayKit.GKGameModelUpdate): void;
}