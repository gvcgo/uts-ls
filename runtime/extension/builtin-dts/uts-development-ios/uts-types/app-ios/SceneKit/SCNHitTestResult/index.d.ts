import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Information about the result of a scene-space or view-space search for scene elements.
 */
export class SCNHitTestResult extends ObjectiveC.NSObject{
    /**
     * The node whose geometry intersects the search ray.
     */
    node: SceneKit.SCNNode
    /**
     * The index of the geometry element whose surface the search ray intersects.
     */
    geometryIndex: Swift.Int
    /**
     * The index of the primitive in the geometry element intersected by the search ray.
     */
    faceIndex: Swift.Int
    /**
     * The point of intersection between the geometry and the search ray, in the local coordinate system of the node containing the geometry.
     */
    localCoordinates: SceneKit.SCNVector3
    /**
     * The point of intersection between the geometry and the search ray, in the scene’s world coordinate system.
     */
    worldCoordinates: SceneKit.SCNVector3
    /**
     * The surface normal vector at the point of intersection, in the local coordinate system of the node containing the geometry intersected by the search ray.
     */
    localNormal: SceneKit.SCNVector3
    /**
     * The surface normal vector at the point of intersection, in the scene’s world coordinate system.
     */
    worldNormal: SceneKit.SCNVector3
    /**
     * The world transform matrix of the node containing the intersection.
     */
    modelTransform: SceneKit.SCNMatrix4
    boneNode: SceneKit.SCNNode
    /**
     * Returns the texture coordinates at the point of intersection for the specified texture mapping channel.
     * @paramLabel withMappingChannel
     */
    textureCoordinates(withMappingChannel: Swift.Int): CoreFoundation.CGPoint;
    constructor();
    simdLocalCoordinates: Swift.SIMD3<Swift.Float>
    simdWorldCoordinates: Swift.SIMD3<Swift.Float>
    simdLocalNormal: Swift.SIMD3<Swift.Float>
    simdWorldNormal: Swift.SIMD3<Swift.Float>
    simdModelTransform: simd.simd_float4x4
}