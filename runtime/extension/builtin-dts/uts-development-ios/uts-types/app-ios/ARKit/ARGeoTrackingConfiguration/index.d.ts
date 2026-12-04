import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

/**
 * A configuration that tracks locations with GPS, map data, and a device's compass.
 */
export class ARGeoTrackingConfiguration extends ARKit.ARConfiguration{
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
     * A set of 3D objects that the framework attempts to detect in the user's environment.
     */
    detectionObjects: Swift.Set<ARKit.ARReferenceObject>
    /**
     * A Boolean value that indicates if the framework searches the physical environment for App Clip Codes.
     */
    appClipCodeTrackingEnabled: Swift.Bool
    /**
     * A flag that indicates if the device tracks App Clip Codes. 
     */
    static supportsAppClipCodeTracking: Swift.Bool
    /**
     * Determines if geotracking supports a particular location.
     * @paramLabel completionHandler
     */
    static checkAvailability(completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Determines if geotracking supports a particular location.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    static checkAvailability(at: CoreLocation.CLLocationCoordinate2D, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Initializes a new geotracking configuration.
     */
    constructor();
}