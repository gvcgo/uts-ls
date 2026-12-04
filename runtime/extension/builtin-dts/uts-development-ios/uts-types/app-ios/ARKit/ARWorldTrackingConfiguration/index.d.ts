export * from "./PlaneDetection"
export * from "./EnvironmentTexturing"

import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A configuration that tracks the position of a device in relation to objects in the environment.
 */
export class ARWorldTrackingConfiguration extends ARKit.ARConfiguration{
    /**
     * A Boolean value that determines whether the device camera uses fixed focus or autofocus behavior.
     */
    isAutoFocusEnabled: Swift.Bool
    /**
     * An option that determines how the framework generates environment textures. 
     */
    environmentTexturing: ARKit.ARWorldTrackingConfiguration.EnvironmentTexturing
    /**
     * A flag that instructs the framework to create environment textures in HDR format. 
     */
    wantsHDREnvironmentTextures: Swift.Bool
    /**
     * A value that specifies whether and how the session automatically attempts to detect flat surfaces in the camera-captured image.
     */
    planeDetection: ARKit.ARWorldTrackingConfiguration.PlaneDetection
    /**
     * The state from a previous AR session to attempt to resume with this session configuration.
     */
    initialWorldMap: ARKit.ARWorldMap
    /**
     * A set of images that ARKit searches for in the user's environment.
     */
    detectionImages: Swift.Set<Swift.Set>
    /**
     * A flag that instructs the framework to estimate and set the scale of a detected or tracked image on your behalf.
     */
    automaticImageScaleEstimationEnabled: Swift.Bool
    /**
     * The number of image anchors to monitor closely for position and orientation updates.
     */
    maximumNumberOfTrackedImages: Swift.Int
    /**
     * A set of 3D objects that the framework attempts to detect in the user’s environment. 
     */
    detectionObjects: Swift.Set<ARKit.ARReferenceObject>
    /**
     * A flag that opts you in to a peer-to-peer multiuser AR experience.
     */
    isCollaborationEnabled: Swift.Bool
    /**
     * A Boolean value that tells you whether the iOS device supports tracking the user's face during a world-tracking session.
     */
    static supportsUserFaceTracking: Swift.Bool
    /**
     * A flag that determines whether ARKit tracks the user's face in a world-tracking session. 
     */
    userFaceTrackingEnabled: Swift.Bool
    /**
     * A Boolean value that indicates if the framework searches the physical environment for App Clip Codes.
     */
    appClipCodeTrackingEnabled: Swift.Bool
    /**
     * A flag that indicates if the device tracks App Clip Codes.
     */
    static supportsAppClipCodeTracking: Swift.Bool
    /**
     * Checks if the device supports scene reconstruction.
     * @paramLabel _
     */
    static supportsSceneReconstruction(param1: ARKit.ARConfiguration.SceneReconstruction): Swift.Bool;
    /**
     * A flag that enables scene reconstruction.
     */
    sceneReconstruction: ARKit.ARConfiguration.SceneReconstruction
    /**
     * Initializes a new world-tracking configuration.
     */
    constructor();
}