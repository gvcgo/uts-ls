export * from "./TrackingState"

import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as simd from 'simd';

/**
 * Information about the camera position and imaging characteristics for a given frame.
 */
export class ARCamera extends ObjectiveC.NSObject{
    /**
     * The position and orientation of the camera in world coordinate space.
     */
    transform: simd.simd_float4x4
    /**
     * The orientation of the camera, expressed as roll, pitch, and yaw values.
     */
    eulerAngles: Swift.SIMD3<Swift.Float>
    /**
     * A matrix that converts between the 2D camera plane and 3D world coordinate space.
     */
    intrinsics: simd.simd_float3x3
    /**
     * The width and height, in pixels, of the captured camera image.
     */
    imageResolution: CoreFoundation.CGSize
    /**
     * A value you use to effect motion blur when rendering your app's virtual content. 
     */
    exposureDuration: Swift.Double
    /**
     * A value you supply to your custom renderer to light your scene. 
     */
    exposureOffset: Swift.Float
    /**
     * A transform matrix appropriate for rendering 3D content to match the image captured by the camera.
     */
    projectionMatrix: simd.simd_float4x4
    /**
     * Returns a transform matrix appropriate for rendering 3D content to match the image captured by the camera, using the specified parameters.
     * @paramLabel for
     * @paramLabel viewportSize
     * @paramLabel zNear
     * @paramLabel zFar
     */
    projectionMatrix(_for: UIKit.UIInterfaceOrientation, viewportSize: CoreFoundation.CGSize, zNear: CoreGraphics.CGFloat, zFar: CoreGraphics.CGFloat): simd.simd_float4x4;
    /**
     * Returns the projection of a point from the 3D world space detected by ARKit into the 2D space of a view rendering the scene.
     * @paramLabel _
     * @paramLabel orientation
     * @paramLabel viewportSize
     */
    projectPoint(param1: Swift.SIMD3<Swift.Float>, orientation: UIKit.UIInterfaceOrientation, viewportSize: CoreFoundation.CGSize): CoreFoundation.CGPoint;
    /**
     * Returns a transform matrix for converting from world space to camera space.
     * @paramLabel for
     */
    viewMatrix(_for: UIKit.UIInterfaceOrientation): simd.simd_float4x4;
    /**
     * The general quality of position tracking available when the camera captured a frame.
     */
    trackingState: ARKit.ARCamera.TrackingState
    /**
     * Returns the projection of a point from the 2D space of a view rendering the scene onto a plane in the 3D world space detected by ARKit.
     * @paramLabel _
     * @paramLabel ontoPlane
     * @paramLabel orientation
     * @paramLabel viewportSize
     */
    unprojectPoint(param1: CoreFoundation.CGPoint, ontoPlane: simd.simd_float4x4, orientation: UIKit.UIInterfaceOrientation, viewportSize: CoreFoundation.CGSize): Swift.SIMD3<Swift.Float>;
}