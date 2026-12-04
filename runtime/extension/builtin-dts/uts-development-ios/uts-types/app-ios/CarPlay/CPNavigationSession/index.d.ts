export * from "./PauseReason"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * An object that represents an active route guidance session.
 */
export class CPNavigationSession extends ObjectiveC.NSObject{
    /**
     * Tells the navigation session to pause the trip for the specified reason.
     * @paramLabel for
     * @paramLabel description
     */
    pauseTrip(_for: CarPlay.CPNavigationSession.PauseReason, description: Swift.String): void;
    /**
     * Tells the navigation session to pause the trip for the specified reason.
     * @paramLabel for
     * @paramLabel description
     * @paramLabel turnCardColor
     */
    pauseTrip(_for: CarPlay.CPNavigationSession.PauseReason, description: Swift.String, turnCardColor: UIKit.UIColor): void;
    /**
     * Tells the navigation session to finish the trip.
     */
    finishTrip(): void;
    /**
     * Tells the navigation session to cancel the trip.
     */
    cancelTrip(): void;
    /**
     * The next set of maneuvers the user should perform while following the current route.
     */
    upcomingManeuvers: CarPlay.CPManeuver[]
    /**
     * The trip associated with the navigation session.
     */
    trip: CarPlay.CPTrip
    /**
     * Updates the travel estimates for the specified maneuver.
     * @paramLabel _
     * @paramLabel for
     */
    updateEstimates(param1: CarPlay.CPTravelEstimates, _for: CarPlay.CPManeuver): void;
}