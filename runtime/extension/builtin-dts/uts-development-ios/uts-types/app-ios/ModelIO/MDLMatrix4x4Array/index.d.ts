import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLMatrix4x4Array extends ObjectiveC.NSObject{
    elementCount: Swift.Int
    precision: ModelIO.MDLDataPrecision
    clear(): void;
    /**
     * @paramLabel elementCount
     */
    constructor(elementCount: Swift.Int);
    constructor();
    float4x4Array: simd.simd_float4x4[]
    double4x4Array: simd.simd_double4x4[]
}