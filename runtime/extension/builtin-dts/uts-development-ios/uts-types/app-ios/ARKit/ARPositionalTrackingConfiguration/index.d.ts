import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';

/**
 * A configuration that tracks only the device’s position in 3D space. 
 */
export class ARPositionalTrackingConfiguration extends ARKit.ARConfiguration{
    /**
     * A value that specifies if and how the session automatically attempts to detect flat surfaces in the camera-captured image.
     */
    planeDetection: ARKit.ARWorldTrackingConfiguration.PlaneDetection
    /**
     * The state from a previous AR session to attempt to resume with this session configuration.
     */
    initialWorldMap: ARKit.ARWorldMap
    /**
     * Creates a new positional tracking configuration.
     */
    constructor();
}