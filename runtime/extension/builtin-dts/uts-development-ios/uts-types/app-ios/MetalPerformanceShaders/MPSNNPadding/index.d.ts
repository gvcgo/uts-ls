import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The protocol that provides a description of how kernels should pad images.
 */
export interface MPSNNPadding<MPSNNPadding> extends NSSecureCoding, NSCoding, NSObjectProtocol{
    paddingMethod<MPSNNPadding>(): MetalPerformanceShaders.MPSNNPaddingMethod;
    label<MPSNNPadding>(): Swift.String;
    /**
     * @paramLabel forSourceImages
     * @paramLabel sourceStates
     * @paramLabel for
     * @paramLabel suggestedDescriptor
     */
    destinationImageDescriptor<MPSNNPadding>(forSourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[], _for: MetalPerformanceShaders.MPSKernel, suggestedDescriptor: MetalPerformanceShaders.MPSImageDescriptor): MetalPerformanceShaders.MPSImageDescriptor;
    inverse<MPSNNPadding>(): MPSNNPadding;
}