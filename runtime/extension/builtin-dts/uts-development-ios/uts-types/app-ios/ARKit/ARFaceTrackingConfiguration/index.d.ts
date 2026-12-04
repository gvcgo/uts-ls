import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A configuration that tracks facial movement and expressions using the front camera. 
 */
export class ARFaceTrackingConfiguration extends ARKit.ARConfiguration{
    /**
     * The maximum number of faces that the framework can track.
     */
    static supportedNumberOfTrackedFaces: Swift.Int
    /**
     * The number of faces to track during the session.
     */
    maximumNumberOfTrackedFaces: Swift.Int
    /**
     * A Boolean value that indicates whether the iOS device supports tracking the user's facial features in a world-tracking session.
     */
    static supportsWorldTracking: Swift.Bool
    /**
     * A Boolean value that instructs a session to provide the app with user face data during a world-tracking session.
     */
    isWorldTrackingEnabled: Swift.Bool
    /**
     * Creates a new face-tracking configuration.
     */
    constructor();
}