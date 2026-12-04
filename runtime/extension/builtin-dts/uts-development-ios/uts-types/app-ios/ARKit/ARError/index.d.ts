export * from "./Code"

import * as Swift from 'Swift';
import * as ARKit from 'ARKit';
import * as Foundation from 'Foundation';

/**
 * An error reported by ARKit.
 */
export class ARError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string that indicates the error domain in Core Foundation.
     */
    static errorDomain: Swift.String
    /**
     * An error that indicates the device doesn’t support the session's configuration.
     */
    static unsupportedConfiguration: ARKit.ARError.Code
    /**
     * An error that indicates the framework failed to access a required sensor.
     */
    static sensorUnavailable: ARKit.ARError.Code
    /**
     * An error that indicates a sensor failed to provide required input.
     */
    static sensorFailed: ARKit.ARError.Code
    /**
     * An error that indicates the app lacks user permission for the camera. 
     */
    static cameraUnauthorized: ARKit.ARError.Code
    /**
     * An error that indicates the app lacks user permission for the microphone. 
     */
    static microphoneUnauthorized: ARKit.ARError.Code
    /**
     * An error that indicates the app lacks user permission for the device's current location.
     */
    static locationUnauthorized: ARKit.ARError.Code
    static highResolutionFrameCaptureInProgress: ARKit.ARError.Code
    static highResolutionFrameCaptureFailed: ARKit.ARError.Code
    /**
     * An error the framework produces when world tracking experiences an unrecoverable problem.
     */
    static worldTrackingFailed: ARKit.ARError.Code
    /**
     * An error the framework produces when a location lacks geotracking support.
     */
    static geoTrackingNotAvailableAtLocation: ARKit.ARError.Code
    /**
     * An error that indicates the framework failed to match localization imagery with the device’s camera captures.
     */
    static geoTrackingFailed: ARKit.ARError.Code
    /**
     * An error that indicates the framework failed to process a reference image.
     */
    static invalidReferenceImage: ARKit.ARError.Code
    /**
     * An error that indicates the framework failed to process a reference object.
     */
    static invalidReferenceObject: ARKit.ARError.Code
    /**
     * An error that indicates the framework failed to process a world map.
     */
    static invalidWorldMap: ARKit.ARError.Code
    /**
     * An error that indicates the configuration contains ambiguous or erroneous data.
     */
    static invalidConfiguration: ARKit.ARError.Code
    /**
     * An error that results when the framework fails to parse collaboration data the app receives over the network.
     */
    static invalidCollaborationData: ARKit.ARError.Code
    /**
     * An error that indicates the framework requires more features to complete a task.
     */
    static insufficientFeatures: ARKit.ARError.Code
    /**
     * An error that indicates the framework failed to merge a detected object.
     */
    static objectMergeFailed: ARKit.ARError.Code
    /**
     * An error the framework produces when file access fails to read or write.
     */
    static fileIOFailed: ARKit.ARError.Code
    /**
     * An error the framework produces when a request fails.
     */
    static requestFailed: ARKit.ARError.Code
}