export * from "./WorldMappingStatus"
export * from "./SegmentationClass"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as ARKit from 'ARKit';
import * as AVFoundation from 'AVFoundation';
import * as Metal from 'Metal';
import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';

/**
 * A video image captured as part of a session with position-tracking information. 
 */
export class ARFrame extends ObjectiveC.NSObject{
    /**
     * The time at which the frame was captured.
     */
    timestamp: Swift.Double
    /**
     * A pixel buffer containing the image captured by the camera.
     */
    capturedImage: CoreVideo.CVBuffer
    exifData: 
    /**
     * A tileable Metal texture created by ARKit to match the visual characteristics of the current video stream.
     */
    cameraGrainTexture: Metal.MTLTexture
    /**
     * A value that specifies the amount of grain present in the camera grain texture.
     */
    cameraGrainIntensity: Swift.Float
    /**
     * Depth data captured in front-camera experiences.
     */
    capturedDepthData: AVFoundation.AVDepthData
    /**
     * The time at which depth data for the frame (if any) was captured.
     */
    capturedDepthDataTimestamp: Swift.Double
    /**
     * Information about the camera position, orientation, and imaging parameters used to capture the frame.
     */
    camera: ARKit.ARCamera
    /**
     * The list of anchors representing positions tracked or objects detected in the scene.
     */
    anchors: ARKit.ARAnchor[]
    /**
     * An estimate of lighting conditions based on the camera image.  
     */
    lightEstimate: ARKit.ARLightEstimate
    /**
     * The current intermediate results of the scene analysis ARKit uses to perform world tracking.
     */
    rawFeaturePoints: ARKit.ARPointCloud
    /**
     * The feasibility of generating or relocalizing a world map for this frame.
     */
    worldMappingStatus: ARKit.ARFrame.WorldMappingStatus
    /**
     * A buffer that contains pixel information identifying the shape of objects from the camera feed that you use to occlude virtual content.
     */
    segmentationBuffer: CoreVideo.CVBuffer
    /**
     * A buffer that represents the estimated depth values from the camera feed that you use to occlude virtual content.
     */
    estimatedDepthData: CoreVideo.CVBuffer
    /**
     * The screen position information of a body that ARKit recognizes in the camera image. 
     */
    detectedBody: ARKit.ARBody2D
    /**
     * The session’s condition with respect to geographic tracking at the time the session captured the frame.
     */
    geoTrackingStatus: ARKit.ARGeoTrackingStatus
    /**
     * Data on the distance between a device's rear camera and real-world objects in an AR experience.
     */
    sceneDepth: ARKit.ARDepthData
    /**
     * An average of distance measurements between a device's rear camera and real-world objects that creates smoother visuals in an AR experience.
     */
    smoothedSceneDepth: ARKit.ARDepthData
    /**
     * Searches for real-world objects or AR anchors in the captured camera image.
     * @paramLabel _
     * @paramLabel types
     */
    hitTest(param1: CoreFoundation.CGPoint, types: ARKit.ARHitTestResult.ResultType): ARKit.ARHitTestResult[];
    /**
     * Get a ray-cast query for a screen point.
     * @paramLabel from
     * @paramLabel allowing
     * @paramLabel alignment
     */
    raycastQuery(from: CoreFoundation.CGPoint, allowing: ARKit.ARRaycastQuery.Target, alignment: ARKit.ARRaycastQuery.TargetAlignment): ARKit.ARRaycastQuery;
    /**
     * Returns an affine transform for converting between normalized image coordinates and a coordinate space appropriate for rendering the camera image onscreen.
     * @paramLabel for
     * @paramLabel viewportSize
     */
    displayTransform(_for: UIKit.UIInterfaceOrientation, viewportSize: CoreFoundation.CGSize): CoreFoundation.CGAffineTransform;
}