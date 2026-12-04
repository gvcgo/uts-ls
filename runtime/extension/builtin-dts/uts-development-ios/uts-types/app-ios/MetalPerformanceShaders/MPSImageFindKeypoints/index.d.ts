import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel that is used to find a list of keypoints.
 */
export class MPSImageFindKeypoints extends MetalPerformanceShaders.MPSKernel{
    keypointRangeInfo: MetalPerformanceShaders.MPSImageKeypointRangeInfo
    /**
     * @paramLabel device
     * @paramLabel info
     */
    constructor(device: Metal.MTLDevice, info: Swift.UnsafePointer<MetalPerformanceShaders.MPSImageKeypointRangeInfo>);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel regions
     * @paramLabel numberOfRegions
     * @paramLabel keypointCount
     * @paramLabel keypointCountBufferOffset
     * @paramLabel keypointDataBuffer
     * @paramLabel keypointDataBufferOffset
     */
    encode(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, regions: Swift.UnsafePointer<Metal.MTLRegion>, numberOfRegions: Swift.Int, keypointCount: Metal.MTLBuffer, keypointCountBufferOffset: Swift.Int, keypointDataBuffer: Metal.MTLBuffer, keypointDataBufferOffset: Swift.Int): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}