import * as ObjectiveC from 'ObjectiveC';

/**
 * A raycast query that ARKit repeats in succession to give you refined results over time.
 */
export class ARTrackedRaycast extends ObjectiveC.NSObject{
    /**
     * Stops repeating the raycast query.
     */
    stopTracking(): void;
}