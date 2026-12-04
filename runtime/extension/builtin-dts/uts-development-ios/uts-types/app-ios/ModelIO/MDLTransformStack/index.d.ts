import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

export class MDLTransformStack extends ObjectiveC.NSObject{
    constructor();
    /**
     * @paramLabel _
     * @paramLabel inverse
     */
    addTranslateOp(param1: Swift.String, inverse: Swift.Bool): ModelIO.MDLTransformTranslateOp;
    /**
     * @paramLabel _
     * @paramLabel inverse
     */
    addRotateXOp(param1: Swift.String, inverse: Swift.Bool): ModelIO.MDLTransformRotateXOp;
    /**
     * @paramLabel _
     * @paramLabel inverse
     */
    addRotateYOp(param1: Swift.String, inverse: Swift.Bool): ModelIO.MDLTransformRotateYOp;
    /**
     * @paramLabel _
     * @paramLabel inverse
     */
    addRotateZOp(param1: Swift.String, inverse: Swift.Bool): ModelIO.MDLTransformRotateZOp;
    /**
     * @paramLabel _
     * @paramLabel order
     * @paramLabel inverse
     */
    addRotateOp(param1: Swift.String, order: ModelIO.MDLTransformOpRotationOrder, inverse: Swift.Bool): ModelIO.MDLTransformRotateOp;
    /**
     * @paramLabel _
     * @paramLabel inverse
     */
    addScaleOp(param1: Swift.String, inverse: Swift.Bool): ModelIO.MDLTransformScaleOp;
    /**
     * @paramLabel _
     * @paramLabel inverse
     */
    addMatrixOp(param1: Swift.String, inverse: Swift.Bool): ModelIO.MDLTransformMatrixOp;
    /**
     * @paramLabel _
     * @paramLabel inverse
     */
    addOrientOp(param1: Swift.String, inverse: Swift.Bool): ModelIO.MDLTransformOrientOp;
    /**
     * @paramLabel withName
     */
    animatedValue(withName: Swift.String): ModelIO.MDLAnimatedValue;
    /**
     * @paramLabel atTime
     */
    float4x4(atTime: Swift.Double): simd.simd_float4x4;
    /**
     * @paramLabel atTime
     */
    double4x4(atTime: Swift.Double): simd.simd_double4x4;
    count(): Swift.Int;
    keyTimes: Foundation.NSNumber[]
    transformOps: ModelIO.MDLTransformOp[]
}