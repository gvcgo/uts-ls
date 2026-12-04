import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A configuration that tracks known images using the rear-facing camera.
 */
export class ARImageTrackingConfiguration extends ARKit.ARConfiguration{
    /**
     * A Boolean value that determines whether the device camera uses fixed focus or autofocus behavior.
     */
    isAutoFocusEnabled: Swift.Bool
    /**
     * A set of images that ARKit searches for and tracks in the user's environment.
     */
    trackingImages: Swift.Set<ARKit.ARReferenceImage>
    /**
     * The number of image anchors to monitor closely for position and orientation updates.
     */
    maximumNumberOfTrackedImages: Swift.Int
    /**
     * Initializes a new image-tracking configuration.
     */
    constructor();
}