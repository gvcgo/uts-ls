import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSTemporalAA extends MetalPerformanceShaders.MPSKernel{
    blendFactor: Swift.Float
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
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSTemporalAA;
    /**
     * @paramLabel with
     */
    encode(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel previousTexture
     * @paramLabel destinationTexture
     * @paramLabel motionVectorTexture
     * @paramLabel depthTexture
     */
    encode(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, previousTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture, motionVectorTexture: Metal.MTLTexture, depthTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}