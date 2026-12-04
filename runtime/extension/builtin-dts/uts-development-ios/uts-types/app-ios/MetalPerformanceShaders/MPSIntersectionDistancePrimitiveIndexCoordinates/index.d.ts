import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An intersection result that contains the origin-intersection distance, intersected primitive index, and intersection point coordinates.
 */
export class MPSIntersectionDistancePrimitiveIndexCoordinates{
    constructor();
    /**
     * @paramLabel distance
     * @paramLabel primitiveIndex
     * @paramLabel coordinates
     */
    constructor(distance: Swift.Float, primitiveIndex: Swift.UInt32, coordinates: Swift.SIMD2<Swift.Float>);
}