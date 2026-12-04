import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An object that represents a sample that has been deleted from the HealthKit store.
 */
export class HKDeletedObject extends ObjectiveC.NSObject{
    /**
     * The universally unique identifier (UUID) for the HealthKit object that was deleted from the store.
     */
    uuid: Foundation.UUID
    /**
     * The metadata associated with the deleted object.
     */
    metadata: 
}