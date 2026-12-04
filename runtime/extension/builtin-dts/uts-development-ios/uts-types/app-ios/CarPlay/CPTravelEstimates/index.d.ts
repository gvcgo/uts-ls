import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CarPlay from 'CarPlay';

/**
 * An object that describes the time and distance remaining for a maneuver in a navigation session.
 */
export class CPTravelEstimates extends ObjectiveC.NSObject{
    /**
     * Creates travel estimates with remaining distance and time.
     * @paramLabel distanceRemaining
     * @paramLabel timeRemaining
     */
    constructor(distanceRemaining: Foundation.Measurement<Foundation.UnitLength>, timeRemaining: Swift.Double);
    /**
     * The remaining distance for the travel estimate.
     */
    distanceRemaining: Foundation.Measurement<Foundation.UnitLength>
    /**
     * The remaining time for the travel estimate.
     */
    timeRemaining: Swift.Double
}