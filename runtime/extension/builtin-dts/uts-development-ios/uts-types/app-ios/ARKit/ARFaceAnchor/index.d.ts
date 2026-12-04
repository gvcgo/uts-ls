export * from "./BlendShapeLocation"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as simd from 'simd';
import * as ARKit from 'ARKit';

/**
 * An anchor for a unique face that is visible in the front-facing camera. 
 */
export class ARFaceAnchor extends ARKit.ARAnchor{
    /**
     * A coarse triangle mesh representing the topology of the detected face. 
     */
    geometry: ARKit.ARFaceGeometry
    /**
     * A transform matrix indicating the position and orientation of the face's left eye.
     */
    leftEyeTransform: simd.simd_float4x4
    /**
     * A transform matrix indicating the position and orientation of the face's right eye.
     */
    rightEyeTransform: simd.simd_float4x4
    /**
     * A position in face coordinate space estimating the direction of the face's gaze.
     */
    lookAtPoint: Swift.SIMD3<Swift.Float>
    /**
     * A dictionary of named coefficients representing the detected facial expression in terms of the movement of specific facial features.
     */
    blendShapes: 
}