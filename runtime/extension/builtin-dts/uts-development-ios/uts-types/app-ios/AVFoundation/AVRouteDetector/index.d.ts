import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An object that detects available media playback routes.
 */
export class AVRouteDetector extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether route detection is in an enabled state.
     */
    isRouteDetectionEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the object detects more than one playback route.
     */
    multipleRoutesDetected: Swift.Bool
    /**
     * A Boolean value that indicates whether route detection includes custom routes.
     */
    detectsCustomRoutes: Swift.Bool
    constructor();
}