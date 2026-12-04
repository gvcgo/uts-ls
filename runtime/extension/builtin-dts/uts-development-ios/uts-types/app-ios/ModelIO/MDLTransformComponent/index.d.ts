import * as ModelIO from 'ModelIO';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as simd from 'simd';

/**
 * The general interface for classes that manage local coordinate space transforms for 3D objects
 */
export interface MDLTransformComponent<MDLTransformComponent> extends MDLComponent, NSObjectProtocol{
    /**
     * The transform matrix that defines the local coordinate space relative to a parent coordinate space.
     */
    matrix: simd.simd_float4x4
    resetsTransform: Swift.Bool
    /**
     * The timestamp for the first timed data sample in the transform component.
     */
    minimumTime: Swift.Double
    /**
     * The timestamp for the last timed data sample in the transform component.
     */
    maximumTime: Swift.Double
    keyTimes: Foundation.NSNumber[]
    /**
     * Sets a new local transform matrix for the specified time sample.
     * @paramLabel _
     * @paramLabel forTime
     */
    setLocalTransform<MDLTransformComponent>(param1: simd.simd_float4x4, forTime: Swift.Double): void;
    /**
     * Sets a new local transform matrix for the specified time sample.
     * @paramLabel _
     */
    setLocalTransform<MDLTransformComponent>(param1: simd.simd_float4x4): void;
    /**
     * Returns the local transform matrix as of the specified time sample.
     * @paramLabel atTime
     */
    localTransform<MDLTransformComponent>(atTime: Swift.Double): simd.simd_float4x4;
    /**
     * Returns the absolute coordinate transformation for an object in a transform hierarchy.
     * @paramLabel with
     * @paramLabel atTime
     */
}

export namespace MDLTransformComponent{
    export function globalTransform<MDLTransformComponent>(_with: ModelIO.MDLObject, atTime: Swift.Double): simd.simd_float4x4;
}