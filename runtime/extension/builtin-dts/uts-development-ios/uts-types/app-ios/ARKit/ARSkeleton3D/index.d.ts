import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as simd from 'simd';

/**
 * The skeleton of a human body that ARKit tracks in 3D space.
 */
export class ARSkeleton3D extends ARKit.ARSkeleton{
    /**
     * The model space transforms for each joint.
     */
    jointModelTransforms: simd.simd_float4x4[]
    /**
     * The local space transforms for each joint.
     */
    jointLocalTransforms: simd.simd_float4x4[]
    /**
     * Returns the model transform for a joint with a given name.
     * @paramLabel for
     */
    modelTransform(_for: ARKit.ARSkeleton.JointName): simd.simd_float4x4;
    /**
     * Returns the local transform for a joint with a given name.
     * @paramLabel for
     */
    localTransform(_for: ARKit.ARSkeleton.JointName): simd.simd_float4x4;
}