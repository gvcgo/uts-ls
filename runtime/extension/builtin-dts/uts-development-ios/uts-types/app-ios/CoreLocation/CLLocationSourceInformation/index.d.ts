import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

/**
 * Information about the source that provides a location.
 */
export class CLLocationSourceInformation extends ObjectiveC.NSObject{
    /**
     * Creates an instance of location source information.
     * @paramLabel softwareSimulationState
     * @paramLabel andExternalAccessoryState
     */
    constructor(softwareSimulationState: Swift.Bool, andExternalAccessoryState: Swift.Bool);
    /**
     * A Boolean value that indicates whether the system generates the location using on-device software simulation.
     */
    isSimulatedBySoftware: Swift.Bool
    /**
     * A Boolean value that indicates whether the system receives the location from an external accessory.
     */
    isProducedByAccessory: Swift.Bool
    /**
     * Creates an instance of location source information.
     */
    constructor();
}