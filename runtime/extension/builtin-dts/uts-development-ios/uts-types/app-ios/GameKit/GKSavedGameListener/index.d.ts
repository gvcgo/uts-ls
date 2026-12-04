import * as GameKit from 'GameKit';

/**
 * A protocol that handles events related to saving game data.
 */
export interface GKSavedGameListener<GKSavedGameListener> extends NSObjectProtocol{
    /**
     * Handles when data changes in a saved game file. 
     * @paramLabel _
     * @paramLabel didModifySavedGame
     */
    player<GKSavedGameListener>(param1: GameKit.GKPlayer, didModifySavedGame: GameKit.GKSavedGame): void;
    /**
     * Handles when data changes in a saved game file. 
     * @paramLabel _
     * @paramLabel hasConflictingSavedGames
     */
    player<GKSavedGameListener>(param1: GameKit.GKPlayer, hasConflictingSavedGames: GameKit.GKSavedGame[]): void;
}