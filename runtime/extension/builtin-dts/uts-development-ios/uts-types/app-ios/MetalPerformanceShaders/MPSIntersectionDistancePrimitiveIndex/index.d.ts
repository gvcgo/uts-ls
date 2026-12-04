import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An intersection result that contains the distance from the ray origin to the intersection point, and the index of the intersected primitive.
 */
export class MPSIntersectionDistancePrimitiveIndex{
    constructor();
    /**
     * @paramLabel distance
     * @paramLabel primitiveIndex
     */
    constructor(distance: Swift.Float, primitiveIndex: Swift.UInt32);
}