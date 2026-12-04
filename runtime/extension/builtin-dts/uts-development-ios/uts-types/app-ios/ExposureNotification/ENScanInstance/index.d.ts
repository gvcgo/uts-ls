import * as ObjectiveC from 'ObjectiveC';
import * as ExposureNotification from 'ExposureNotification';
import * as Swift from 'Swift';

/**
 * The aggregation of attenuations of beacons received during a scan.
 */
export class ENScanInstance extends ObjectiveC.NSObject{
    /**
     * The minimum attenuation of beacons received during the scan.
     */
    minimumAttenuation: Swift.UInt8
    /**
     * The aggregation of the attenuations of beacons received during the scan.
     */
    typicalAttenuation: Swift.UInt8
    /**
     * The number of seconds elapsed since the previous scan.
     */
    secondsSinceLastScan: Swift.Int
    constructor();
}