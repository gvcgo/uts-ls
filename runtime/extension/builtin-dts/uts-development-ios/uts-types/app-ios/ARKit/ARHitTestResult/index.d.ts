export * from "./ResultType"

import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as CoreGraphics from 'CoreGraphics';
import * as ARKit from 'ARKit';

/**
 * Information about a real-world surface found by examining a point on the screen.
 */
export class ARHitTestResult extends ObjectiveC.NSObject{
    /**
     * The kind of detected feature the search result represents.
     */
    type: ARKit.ARHitTestResult.ResultType
    /**
     * The distance, in meters, from the camera to the detected surface.
     */
    distance: CoreGraphics.CGFloat
    /**
     * The position and orientation of the result relative to the nearest anchor or feature point.
     */
    localTransform: simd.simd_float4x4
    /**
     * The position and orientation of the result relative to the world coordinate system. 
     */
    worldTransform: simd.simd_float4x4
    /**
     * The anchor representing the detected surface, if any.
     */
    anchor: ARKit.ARAnchor
}