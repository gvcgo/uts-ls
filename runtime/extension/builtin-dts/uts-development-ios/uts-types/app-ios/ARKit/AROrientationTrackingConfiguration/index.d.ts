import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A configuration that tracks only the device’s orientation using the rear-facing camera. 
 */
export class AROrientationTrackingConfiguration extends ARKit.ARConfiguration{
    /**
     * A Boolean value that determines whether the device camera uses fixed focus or autofocus behavior.
     */
    isAutoFocusEnabled: Swift.Bool
    /**
     * Initializes a new orientation tracking configuration.
     */
    constructor();
}