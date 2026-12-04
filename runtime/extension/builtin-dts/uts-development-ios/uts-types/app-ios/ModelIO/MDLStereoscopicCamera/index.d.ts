import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as simd from 'simd';
import * as Swift from 'Swift';

/**
 * A point of view for rendering a stereoscopic display of a 3D scene.
 */
export class MDLStereoscopicCamera extends ModelIO.MDLCamera{
    /**
     * The distance, in millimeters, between the stereoscopic camera’s two viewpoints.
     */
    interPupillaryDistance: Swift.Float
    /**
     * The angle, in degrees, at which the camera’s left viewpoint faces toward a central focal point.
     */
    leftVergence: Swift.Float
    /**
     * The angle, in degrees, at which the camera’s right viewpoint faces toward a central focal point.
     */
    rightVergence: Swift.Float
    /**
     * The amount, as a fraction of image width, by which the images from the camera’s two viewpoints overlap.
     */
    overlap: Swift.Float
    /**
     * The transformation matrix that determines the position and orientation of the camera’s left viewpoint relative to a scene.
     */
    leftViewMatrix: simd.simd_float4x4
    /**
     * The transformation matrix that determines the position and orientation of the camera’s right viewpoint relative to a scene.
     */
    rightViewMatrix: simd.simd_float4x4
    /**
     * The transformation matrix that determines the extent of a scene visible to the camera’s left viewpoint.
     */
    leftProjectionMatrix: simd.simd_float4x4
    /**
     * The transformation matrix that determines the extent of a scene visible to the camera’s right viewpoint.
     */
    rightProjectionMatrix: simd.simd_float4x4
    constructor();
}