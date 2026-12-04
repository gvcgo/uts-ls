import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';

/**
 * Identity characteristics that can match one or more beacons.
 */
export class CLBeaconIdentityConstraint extends ObjectiveC.NSObject{
    /**
     * The UUID necessary to satisfy the constraint.
     */
    uuid: Foundation.UUID
    /**
     * Create a beacon identity constraint containing the UUID, major, and minor characteristics.
     * @paramLabel uuid
     */
    constructor(uuid: Foundation.UUID);
    /**
     * Create a beacon identity constraint containing the UUID, major, and minor characteristics.
     * @paramLabel uuid
     * @paramLabel major
     */
    constructor(uuid: Foundation.UUID, major: Swift.UInt16);
    /**
     * Create a beacon identity constraint containing the UUID, major, and minor characteristics.
     * @paramLabel uuid
     * @paramLabel major
     * @paramLabel minor
     */
    constructor(uuid: Foundation.UUID, major: Swift.UInt16, minor: Swift.UInt16);
    /**
     * Create a beacon identity constraint containing the UUID, major, and minor characteristics.
     */
    constructor();
    /**
     * The constraint’s value for the major identity characteristic.
     */
    major: Swift.UInt16
    /**
     * The constraint’s value for the minor identity characteristic.
     */
    minor: Swift.UInt16
}