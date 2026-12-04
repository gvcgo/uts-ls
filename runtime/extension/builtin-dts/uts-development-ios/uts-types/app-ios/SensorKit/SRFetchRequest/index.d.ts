import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';

/**
 * An object that defines the criteria for a sample query.
 */
export class SRFetchRequest extends ObjectiveC.NSObject{
    /**
     * Fetches sample information that occurs after this time.
     */
    from: SensorKit.SRAbsoluteTime
    /**
     * Fetches sample information that occurs before this time. 
     */
    to: SensorKit.SRAbsoluteTime
    /**
     * The device to query for sample data.
     */
    device: SensorKit.SRDevice
    constructor();
}