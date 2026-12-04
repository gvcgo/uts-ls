import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A description of the local coordinate space transformations for a 3D object.
 */
export class MDLTransform extends ObjectiveC.NSObject{
    /**
     * Initializes a transform object to match the specified transform component.
     */
    constructor();
    /**
     * Initializes a transform object to match the specified transform component.
     * @paramLabel identity
     */
    constructor(identity: void);
    /**
     * Initializes a transform object to match the specified transform component.
     * @paramLabel transformComponent
     */
    constructor(transformComponent: ModelIO.MDLTransformComponent);
    /**
     * Initializes a transform object to match the specified transform component.
     * @paramLabel transformComponent
     * @paramLabel resetsTransform
     */
    constructor(transformComponent: ModelIO.MDLTransformComponent, resetsTransform: Swift.Bool);
    /**
     * Initializes a transform object to match the specified transform component.
     * @paramLabel matrix
     */
    constructor(matrix: simd.simd_float4x4);
    /**
     * Initializes a transform object to match the specified transform component.
     * @paramLabel matrix
     * @paramLabel resetsTransform
     */
    constructor(matrix: simd.simd_float4x4, resetsTransform: Swift.Bool);
    /**
     * Sets all factors of the transform to those of the identity transformation.
     */
    setIdentity(): void;
    /**
     * Returns the x-, y-, and z-axis offsets of the transform relative to its parent coordinate space, as of the specified time sample.
     * @paramLabel atTime
     */
    translation(atTime: Swift.Double): Swift.SIMD3<Swift.Float>;
    /**
     * Returns the orientation of the transform relative to its parent coordinate space, as of the specified time sample.
     * @paramLabel atTime
     */
    rotation(atTime: Swift.Double): Swift.SIMD3<Swift.Float>;
    /**
     * Returns the x-, y-, and z-axis shear factors of the transform relative to its parent coordinate space, as of the specified time sample.
     * @paramLabel atTime
     */
    shear(atTime: Swift.Double): Swift.SIMD3<Swift.Float>;
    /**
     * Returns the x-, y-, and z-axis scale factors of the transform relative to its parent coordinate space, as of the specified time sample.
     * @paramLabel atTime
     */
    scale(atTime: Swift.Double): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel _
     * @paramLabel forTime
     */
    setMatrix(param1: simd.simd_float4x4, forTime: Swift.Double): void;
    /**
     * Sets the x-, y-, and z-axis offsets of the transform for the specified time sample.
     * @paramLabel _
     * @paramLabel forTime
     */
    setTranslation(param1: Swift.SIMD3<Swift.Float>, forTime: Swift.Double): void;
    /**
     * Sets the orientation of the transform for the specified time sample.
     * @paramLabel _
     * @paramLabel forTime
     */
    setRotation(param1: Swift.SIMD3<Swift.Float>, forTime: Swift.Double): void;
    /**
     * Sets the x-, y-, and z-axis shear factors of the transform for the specified time sample.
     * @paramLabel _
     * @paramLabel forTime
     */
    setShear(param1: Swift.SIMD3<Swift.Float>, forTime: Swift.Double): void;
    /**
     * Sets the x-, y-, and z-axis scale factors of the transform for the specified time sample.
     * @paramLabel _
     * @paramLabel forTime
     */
    setScale(param1: Swift.SIMD3<Swift.Float>, forTime: Swift.Double): void;
    /**
     * Returns the orientation of the transform as a rotation matrix, as of the specified time sample.
     * @paramLabel atTime
     */
    rotationMatrix(atTime: Swift.Double): simd.simd_float4x4;
    /**
     * The x-, y-, and z-axis offsets of the transform relative to its parent coordinate space.
     */
    translation: Swift.SIMD3<Swift.Float>
    /**
     * The orientation, as a vector of Euler angles in radians, of the transform relative to its parent coordinate space.
     */
    rotation: Swift.SIMD3<Swift.Float>
    /**
     * The x-, y-, and z-axis shear factors of the transform relative to its parent coordinate space.
     */
    shear: Swift.SIMD3<Swift.Float>
    /**
     * The x-, y-, and z-axis scale factors of the transform relative to its parent coordinate space.
     */
    scale: Swift.SIMD3<Swift.Float>
}