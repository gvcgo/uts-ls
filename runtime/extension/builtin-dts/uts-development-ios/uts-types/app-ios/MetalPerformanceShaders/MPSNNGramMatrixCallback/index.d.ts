import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export interface MPSNNGramMatrixCallback<MPSNNGramMatrixCallback> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * @paramLabel forSourceImage
     * @paramLabel destinationImage
     */
    alpha<MPSNNGramMatrixCallback>(forSourceImage: MetalPerformanceShaders.MPSImage, destinationImage: MetalPerformanceShaders.MPSImage): Swift.Float;
}