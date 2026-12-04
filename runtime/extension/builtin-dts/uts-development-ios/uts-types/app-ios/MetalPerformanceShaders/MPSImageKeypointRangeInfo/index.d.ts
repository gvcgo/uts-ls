import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A structure that specifies information to find the keypoints in an image.
 */
export class MPSImageKeypointRangeInfo{
    constructor();
    /**
     * @paramLabel maximumKeypoints
     * @paramLabel minimumThresholdValue
     */
    constructor(maximumKeypoints: Swift.Int, minimumThresholdValue: Swift.Float);
}