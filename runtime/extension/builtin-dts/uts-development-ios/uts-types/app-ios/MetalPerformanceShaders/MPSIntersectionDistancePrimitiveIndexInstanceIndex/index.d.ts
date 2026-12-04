import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An intersection result that contains the origin-intersection distance, and intersected primitive and instance indices.
 */
export class MPSIntersectionDistancePrimitiveIndexInstanceIndex{
    constructor();
    /**
     * @paramLabel distance
     * @paramLabel primitiveIndex
     * @paramLabel instanceIndex
     */
    constructor(distance: Swift.Float, primitiveIndex: Swift.UInt32, instanceIndex: Swift.UInt32);
}