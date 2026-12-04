import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSSVGF extends MetalPerformanceShaders.MPSKernel{
    depthWeight: Swift.Float
    normalWeight: Swift.Float
    luminanceWeight: Swift.Float
    temporalWeighting: MetalPerformanceShaders.MPSTemporalWeighting
    temporalReprojectionBlendFactor: Swift.Float
    reprojectionThreshold: Swift.Float
    minimumFramesForVarianceEstimation: Swift.Int
    varianceEstimationRadius: Swift.Int
    varianceEstimationSigma: Swift.Float
    variancePrefilterSigma: Swift.Float
    variancePrefilterRadius: Swift.Int
    bilateralFilterSigma: Swift.Float
    bilateralFilterRadius: Swift.Int
    channelCount: Swift.Int
    channelCount2: Swift.Int
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSSVGF;
    /**
     * @paramLabel with
     */
    encode(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel previousTexture
     * @paramLabel destinationTexture
     * @paramLabel previousLuminanceMomentsTexture
     * @paramLabel destinationLuminanceMomentsTexture
     * @paramLabel previousFrameCount
     * @paramLabel destinationFrameCount
     * @paramLabel motionVectorTexture
     * @paramLabel depthNormalTexture
     * @paramLabel previousDepthNormalTexture
     */
    encodeReprojection(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, previousTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, previousLuminanceMomentsTexture: Metal.MTLTexture, destinationLuminanceMomentsTexture: Metal.MTLTexture, previousFrameCount: Metal.MTLTexture, destinationFrameCount: Metal.MTLTexture, motionVectorTexture: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture, previousDepthNormalTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel previousTexture
     * @paramLabel destinationTexture
     * @paramLabel previousLuminanceMomentsTexture
     * @paramLabel destinationLuminanceMomentsTexture
     * @paramLabel sourceTexture2
     * @paramLabel previousTexture2
     * @paramLabel destinationTexture2
     * @paramLabel previousLuminanceMomentsTexture2
     * @paramLabel destinationLuminanceMomentsTexture2
     * @paramLabel previousFrameCount
     * @paramLabel destinationFrameCount
     * @paramLabel motionVectorTexture
     * @paramLabel depthNormalTexture
     * @paramLabel previousDepthNormalTexture
     */
    encodeReprojection(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, previousTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, previousLuminanceMomentsTexture: Metal.MTLTexture, destinationLuminanceMomentsTexture: Metal.MTLTexture, sourceTexture2: Metal.MTLTexture, previousTexture2: Metal.MTLTexture, destinationTexture2: Metal.MTLTexture, previousLuminanceMomentsTexture2: Metal.MTLTexture, destinationLuminanceMomentsTexture2: Metal.MTLTexture, previousFrameCount: Metal.MTLTexture, destinationFrameCount: Metal.MTLTexture, motionVectorTexture: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture, previousDepthNormalTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel luminanceMomentsTexture
     * @paramLabel destinationTexture
     * @paramLabel frameCount
     * @paramLabel depthNormalTexture
     */
    encodeVarianceEstimation(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, luminanceMomentsTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, frameCount: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel luminanceMomentsTexture
     * @paramLabel destinationTexture
     * @paramLabel sourceTexture2
     * @paramLabel luminanceMomentsTexture2
     * @paramLabel destinationTexture2
     * @paramLabel frameCount
     * @paramLabel depthNormalTexture
     */
    encodeVarianceEstimation(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, luminanceMomentsTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, sourceTexture2: Metal.MTLTexture, luminanceMomentsTexture2: Metal.MTLTexture, destinationTexture2: Metal.MTLTexture, frameCount: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel to
     * @paramLabel stepDistance
     * @paramLabel sourceTexture
     * @paramLabel destinationTexture
     * @paramLabel depthNormalTexture
     */
    encodeBilateralFilter(to: Metal.MTLCommandBuffer, stepDistance: Swift.Int, sourceTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel to
     * @paramLabel stepDistance
     * @paramLabel sourceTexture
     * @paramLabel destinationTexture
     * @paramLabel sourceTexture2
     * @paramLabel destinationTexture2
     * @paramLabel depthNormalTexture
     */
    encodeBilateralFilter(to: Metal.MTLCommandBuffer, stepDistance: Swift.Int, sourceTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, sourceTexture2: Metal.MTLTexture, destinationTexture2: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}