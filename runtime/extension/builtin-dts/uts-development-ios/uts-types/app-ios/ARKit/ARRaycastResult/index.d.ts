import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as simd from 'simd';

/**
 * Information about a real-world surface found by examining a point on the screen.
 */
export class ARRaycastResult extends ObjectiveC.NSObject{
    /**
     * The position, rotation, and scale, of the ray's intersection with the target.
     */
    worldTransform: simd.simd_float4x4
    /**
     * The type of surface that the ray intersects.
     */
    target: ARKit.ARRaycastQuery.Target
    /**
     * The alignment of the plane that the ray intersected.
     */
    targetAlignment: ARKit.ARRaycastQuery.TargetAlignment
    /**
     * The anchor for the plane that the ray intersected. 
     */
    anchor: ARKit.ARAnchor
}