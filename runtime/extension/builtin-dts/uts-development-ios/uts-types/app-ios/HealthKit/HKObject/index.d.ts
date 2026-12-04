import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';

/**
 * A piece of data that can be stored inside the HealthKit store.
 */
export class HKObject extends ObjectiveC.NSObject{
    /**
     * The universally unique identifier (UUID) for this HealthKit object.
     */
    uuid: Foundation.UUID
    /**
     * A HealthKit source, representing the app or device that created this object.
     */
    source: HealthKit.HKSource
    /**
     * The app or device that created this object.
     */
    sourceRevision: HealthKit.HKSourceRevision
    /**
     * The device that generated the data for this object.
     */
    device: HealthKit.HKDevice
    /**
     * The metadata for this HealthKit object.
     */
    metadata: 
}