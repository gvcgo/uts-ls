import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export interface MPSNNLossCallback<MPSNNLossCallback> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * @paramLabel forSourceImage
     * @paramLabel destinationImage
     */
    scalarWeight<MPSNNLossCallback>(forSourceImage: MetalPerformanceShaders.MPSImage, destinationImage: MetalPerformanceShaders.MPSImage): Swift.Float;
}