export * from "./Location"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An object that allows players to view and manage their Game Center information from within your game.
 */
export class GKAccessPoint extends ObjectiveC.NSObject{
    /**
     * The shared access point object.
     */
    static shared: GameKit.GKAccessPoint
    /**
     * A Boolean value that determines whether to display the access point.
     */
    isActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the access point is visible.
     */
    isVisible: Swift.Bool
    /**
     * A Boolean value that indicates whether the game is presenting the Game Center dashboard.
     */
    isPresentingGameCenter: Swift.Bool
    /**
     * A Boolean value that indicates whether to display highlights for achievements and current ranks for leaderboards.
     */
    showHighlights: Swift.Bool
    /**
     * The corner of the screen to display the access point.
     */
    location: GameKit.GKAccessPoint.Location
    /**
     * The frame of the access point in screen coordinates.
     */
    frameInScreenCoordinates: CoreFoundation.CGRect
    /**
     * The window that contains the access point.
     */
    parentWindow: UIKit.UIWindow
    /**
     * Displays the Game Center dashboard in the specified state.
     * @paramLabel handler
     */
    trigger(handler: (param0: void)=> void): void;
    /**
     * Displays the Game Center dashboard in the specified state.
     * @paramLabel state
     * @paramLabel handler
     */
    trigger(state: GameKit.GKGameCenterViewControllerState, handler: (param0: void)=> void): void;
    constructor();
}