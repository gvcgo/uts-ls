import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';

/**
 * An object that describes the reason the framework deletes samples.
 */
export class SRDeletionRecord extends ObjectiveC.NSObject{
    /**
     * The time the framework begins deleting samples.
     */
    startTime: SensorKit.SRAbsoluteTime
    /**
     * The time the framework finishes deleting samples.
     */
    endTime: SensorKit.SRAbsoluteTime
    /**
     * The reason the framework deletes samples.
     */
    reason: SensorKit.SRDeletionReason
    constructor();
}