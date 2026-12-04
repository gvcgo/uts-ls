import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Parameters that control reading and writing of a particular set of feature channels.
 */
export class MPSImageReadWriteParams{
    constructor();
    /**
     * @paramLabel featureChannelOffset
     * @paramLabel numberOfFeatureChannelsToReadWrite
     */
    constructor(featureChannelOffset: Swift.Int, numberOfFeatureChannelsToReadWrite: Swift.Int);
}