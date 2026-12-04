import * as ModelIO from 'ModelIO';
import * as simd from 'simd';
import * as Swift from 'Swift';

export interface MDLTransformOp<MDLTransformOp>{
    name: Swift.String
    /**
     * @paramLabel atTime
     */
    float4x4<MDLTransformOp>(atTime: Swift.Double): simd.simd_float4x4;
    /**
     * @paramLabel atTime
     */
    double4x4<MDLTransformOp>(atTime: Swift.Double): simd.simd_double4x4;
    isInverseOp<MDLTransformOp>(): Swift.Bool;
}