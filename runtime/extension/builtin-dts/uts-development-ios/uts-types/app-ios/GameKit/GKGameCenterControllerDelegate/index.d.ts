import * as GameKit from 'GameKit';

/**
 * The delegate that GameKit calls when the player dismisses the dashboard.
 */
export interface GKGameCenterControllerDelegate<GKGameCenterControllerDelegate> extends NSObjectProtocol{
    /**
     * Handles when the player dismisses the dashboard.
     * @paramLabel _
     */
    gameCenterViewControllerDidFinish<GKGameCenterControllerDelegate>(param1: GameKit.GKGameCenterViewController): void;
}