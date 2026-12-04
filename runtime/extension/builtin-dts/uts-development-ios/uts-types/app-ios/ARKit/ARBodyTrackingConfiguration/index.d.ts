import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A configuration that tracks human body poses, planar surfaces, and images using the rear-facing camera.
 */
export class ARBodyTrackingConfiguration extends ARKit.ARConfiguration{
    /**
     * A Boolean value that determines whether the device camera uses fixed focus or autofocus behavior.
     */
    isAutoFocusEnabled: Swift.Bool
    /**
     * The state from a previous AR session to attempt to resume with this session configuration.
     */
    initialWorldMap: ARKit.ARWorldMap
    /**
     * The behavior ARKit uses for generating environment textures.
     */
    environmentTexturing: ARKit.ARWorldTrackingConfiguration.EnvironmentTexturing
    /**
     * A flag that instructs ARKit to create environment textures in HDR format. 
     */
    wantsHDREnvironmentTextures: Swift.Bool
    /**
     * A value specifying whether and how the session attempts to automatically detect flat surfaces in the camera-captured image.
     */
    planeDetection: ARKit.ARWorldTrackingConfiguration.PlaneDetection
    /**
     * A set of images that ARKit searches for in the user's environment.
     */
    detectionImages: Swift.Set<ARKit.ARReferenceImage>
    /**
     * A flag that instructs ARKit to estimate and set the scale of a tracked image on your behalf.
     */
    automaticImageScaleEstimationEnabled: Swift.Bool
    /**
     * A flag that determines whether ARKit estimates the height of a body that it's tracking.
     */
    automaticSkeletonScaleEstimationEnabled: Swift.Bool
    /**
     * The number of image anchors to monitor closely for position and orientation updates.
     */
    maximumNumberOfTrackedImages: Swift.Int
    /**
     * A Boolean value that indicates if the framework searches the physical environment for App Clip Codes.
     */
    appClipCodeTrackingEnabled: Swift.Bool
    /**
     * A flag that indicates if the device tracks App Clip Codes.
     */
    static supportsAppClipCodeTracking: Swift.Bool
    /**
     * Creates a new body tracking configuration.
     */
    constructor();
}