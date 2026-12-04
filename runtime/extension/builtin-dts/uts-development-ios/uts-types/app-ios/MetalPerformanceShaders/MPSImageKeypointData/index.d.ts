import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A structure that specifies keypoint information.
 */
export class MPSImageKeypointData{
    constructor();
    /**
     * @paramLabel keypointCoordinate
     * @paramLabel keypointColorValue
     */
    constructor(keypointCoordinate: Swift.SIMD2<Swift.UInt16>, keypointColorValue: Swift.Float);
}