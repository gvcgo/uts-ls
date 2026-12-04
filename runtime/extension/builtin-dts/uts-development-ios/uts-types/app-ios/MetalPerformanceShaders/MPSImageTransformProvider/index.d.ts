import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A general interface for objects that provide image resampling. 
 */
export interface MPSImageTransformProvider<MPSImageTransformProvider> extends NSObjectProtocol, NSSecureCoding, NSCoding{
    /**
     * @paramLabel forSourceImage
     * @paramLabel handle
     */
    transform<MPSImageTransformProvider>(forSourceImage: MetalPerformanceShaders.MPSImage, handle: MetalPerformanceShaders.MPSHandle): MetalPerformanceShaders.MPSScaleTransform;
}