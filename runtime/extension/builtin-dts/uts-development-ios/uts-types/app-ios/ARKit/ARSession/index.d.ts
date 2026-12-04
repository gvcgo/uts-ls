export * from "./RunOptions"
export * from "./CollaborationData"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as simd from 'simd';
import * as Dispatch from 'Dispatch';
import * as ARKit from 'ARKit';
import * as Foundation from 'Foundation';

/**
 * The object that manages the major tasks associated with every AR experience, such as motion tracking, camera passthrough, and image analysis.
 */
export class ARSession extends ObjectiveC.NSObject{
    /**
     * A unique identifier of the running session.
     */
    identifier: Foundation.UUID
    /**
     * An object you provide to receive captured video images and tracking information, or to respond to changes in session status.
     */
    delegate: ARKit.ARSessionDelegate
    /**
     * The dispatch queue through which the session calls your delegate methods.
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * The most recent still frame captured by the active camera feed, including ARKit's interpretation of it. 
     */
    currentFrame: ARKit.ARFrame
    /**
     * An object that defines motion and scene tracking behaviors for the session.
     */
    configuration: ARKit.ARConfiguration
    /**
     * Starts AR processing for the session with the specified configuration and options.
     * @paramLabel _
     * @paramLabel options
     */
    run(param1: ARKit.ARConfiguration, options: ARKit.ARSession.RunOptions): void;
    /**
     * Pauses processing in the session.
     */
    pause(): void;
    /**
     * Adds the specified anchor to be tracked by the session.
     * @paramLabel anchor
     */
    add(anchor: ARKit.ARAnchor): void;
    /**
     * Removes the specified anchor from tracking by the session.
     * @paramLabel anchor
     */
    remove(anchor: ARKit.ARAnchor): void;
    /**
     * Changes the basis for the AR world coordinate space using the specified transform.
     * @paramLabel relativeTransform
     */
    setWorldOrigin(relativeTransform: simd.simd_float4x4): void;
    /**
     * Returns an object encapsulating the world-tracking session's space-mapping state and set of anchors.
     * @paramLabel completionHandler
     */
    getCurrentWorldMap(completionHandler: (param0: [ARKit.ARWorldMap, Error])=> void): void;
    currentWorldMap(): ARKit.ARWorldMap;
    /**
     * Creates a reference object (for 3D object detection) from the specified region of the session’s world space.
     * @paramLabel transform
     * @paramLabel center
     * @paramLabel extent
     * @paramLabel completionHandler
     */
    createReferenceObject(transform: simd.simd_float4x4, center: Swift.SIMD3<Swift.Float>, extent: Swift.SIMD3<Swift.Float>, completionHandler: (param0: [ARKit.ARReferenceObject, Error])=> void): void;
    /**
     * Creates a reference object (for 3D object detection) from the specified region of the session’s world space.
     * @paramLabel transform
     * @paramLabel center
     * @paramLabel extent
     */
    createReferenceObject(transform: simd.simd_float4x4, center: Swift.SIMD3<Swift.Float>, extent: Swift.SIMD3<Swift.Float>): ARKit.ARReferenceObject;
    /**
     * Checks once for intersections between a ray and real-world surfaces. 
     * @paramLabel _
     */
    raycast(param1: ARKit.ARRaycastQuery): ARKit.ARRaycastResult[];
    /**
     * Repeats a ray-cast query over time to notify you of updated surfaces in the physical environment.
     * @paramLabel _
     * @paramLabel updateHandler
     */
    trackedRaycast(param1: ARKit.ARRaycastQuery, updateHandler: (param0: (ARKit.ARRaycastResult[]))=> void): ARKit.ARTrackedRaycast;
    /**
     * Updates your session with information about the physical environment that is collected by another user. 
     * @paramLabel with
     */
    update(_with: ARKit.ARSession.CollaborationData): void;
    /**
     * Converts a position in the framework’s local coordinate system to latitude, longitude and altitude.
     * @paramLabel forPoint
     * @paramLabel completionHandler
     */
    getGeoLocation(forPoint: Swift.SIMD3<Swift.Float>, completionHandler: (param0: [CoreLocation.CLLocationCoordinate2D, Swift.Double, Error])=> void): void;
    /**
     * @paramLabel forPoint
     */
    geoLocation(forPoint: Swift.SIMD3<Swift.Float>): [CoreLocation.CLLocationCoordinate2D, Swift.Double];
    /**
     * @paramLabel completion
     */
    captureHighResolutionFrame(completion: (param0: [ARKit.ARFrame, Error])=> void): void;
    captureHighResolutionFrame(): ARKit.ARFrame;
    constructor();
}