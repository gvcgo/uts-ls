import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreLocation from 'CoreLocation';

/**
 * A region used to detect the presence of iBeacon devices.
 */
export class CLBeaconRegion extends CoreLocation.CLRegion{
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     * @paramLabel uuid
     * @paramLabel identifier
     */
    constructor(uuid: Foundation.UUID, identifier: Swift.String);
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     * @paramLabel proximityUUID
     * @paramLabel identifier
     */
    constructor(proximityUUID: Foundation.UUID, identifier: Swift.String);
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     * @paramLabel uuid
     * @paramLabel major
     * @paramLabel identifier
     */
    constructor(uuid: Foundation.UUID, major: Swift.UInt16, identifier: Swift.String);
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     * @paramLabel proximityUUID
     * @paramLabel major
     * @paramLabel identifier
     */
    constructor(proximityUUID: Foundation.UUID, major: Swift.UInt16, identifier: Swift.String);
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     * @paramLabel uuid
     * @paramLabel major
     * @paramLabel minor
     * @paramLabel identifier
     */
    constructor(uuid: Foundation.UUID, major: Swift.UInt16, minor: Swift.UInt16, identifier: Swift.String);
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     * @paramLabel proximityUUID
     * @paramLabel major
     * @paramLabel minor
     * @paramLabel identifier
     */
    constructor(proximityUUID: Foundation.UUID, major: Swift.UInt16, minor: Swift.UInt16, identifier: Swift.String);
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     * @paramLabel beaconIdentityConstraint
     * @paramLabel identifier
     */
    constructor(beaconIdentityConstraint: CoreLocation.CLBeaconIdentityConstraint, identifier: Swift.String);
    /**
     * Retrieves data that you can use to advertise the current device as a beacon.
     * @paramLabel withMeasuredPower
     */
    peripheralData(withMeasuredPower: Foundation.NSNumber): Foundation.NSMutableDictionary;
    /**
     * The beacon identity constraint that defines the beacon region.
     */
    beaconIdentityConstraint: CoreLocation.CLBeaconIdentityConstraint
    /**
     * The UUID value from the beacon identity constraint that defines the beacon region.
     */
    uuid: Foundation.UUID
    /**
     * The unique ID of the beacons being targeted.
     */
    proximityUUID: Foundation.UUID
    /**
     * The major value from the beacon identity constraint that defines the beacon region.
     */
    major: Foundation.NSNumber
    /**
     * The minor value from the beacon identity constraint that defines the beacon region.
     */
    minor: Foundation.NSNumber
    /**
     * A Boolean value that indicates whether Core Location sends beacon notifications when the device’s display is on.
     */
    notifyEntryStateOnDisplay: Swift.Bool
    /**
     * Initializes and returns a region object that targets a beacon with the specified proximity ID, major value, and minor value.
     */
    constructor();
}