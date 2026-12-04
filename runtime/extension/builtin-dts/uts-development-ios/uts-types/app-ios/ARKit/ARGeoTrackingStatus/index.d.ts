export * from "./StateReason"
export * from "./Accuracy"
export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';

/**
 * The state, accuracy, and reason that are possible for geo-tracking’s current condition.
 */
export class ARGeoTrackingStatus extends ObjectiveC.NSObject{
    /**
     * A value that describes the session’s current geo-tracking state.
     */
    state: ARKit.ARGeoTrackingStatus.State
    /**
     * The accuracy of geo tracking at the time the session captured the frame.
     */
    accuracy: ARKit.ARGeoTrackingStatus.Accuracy
    /**
     * The reason for the frame’s geo-tracking state.
     */
    stateReason: ARKit.ARGeoTrackingStatus.StateReason
}