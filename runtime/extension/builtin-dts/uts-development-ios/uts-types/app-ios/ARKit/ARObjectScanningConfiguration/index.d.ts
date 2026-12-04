import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A configuration that recognizes objects and collects high-fidelity data about specific objects using the rear-facing camera.
 */
export class ARObjectScanningConfiguration extends ARKit.ARConfiguration{
    /**
     * A Boolean value that determines whether the device camera uses fixed focus or autofocus behavior.
     */
    isAutoFocusEnabled: Swift.Bool
    /**
     * A value specifying whether and how the session attempts to automatically detect flat surfaces in the camera-captured image.
     */
    planeDetection: ARKit.ARWorldTrackingConfiguration.PlaneDetection
    /**
     * Initializes a new object scanning configuration.
     */
    constructor();
}