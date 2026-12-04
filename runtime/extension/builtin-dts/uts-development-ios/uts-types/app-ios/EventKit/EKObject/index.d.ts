import * as ObjectiveC from 'ObjectiveC';
import * as EventKit from 'EventKit';
import * as Swift from 'Swift';

/**
 * An abstract superclass for all EventKit classes that have persistent instances.
 */
export class EKObject extends ObjectiveC.NSObject{
    /**
     * Returns whether this object or any of the objects it contains has uncommitted changes.
     */
    hasChanges: Swift.Bool
    /**
     * A Boolean value that indicates whether this object has ever been saved.
     */
    isNew: Swift.Bool
    /**
     * Returns this object to its saved state.
     */
    reset(): void;
    /**
     * Rolls back the property values of this object to its original state when it was first fetched.
     */
    rollback(): void;
    /**
     * Merges changes to this object with the latest saved values.
     */
    refresh(): Swift.Bool;
    constructor();
}