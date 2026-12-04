import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSMatrixRandomMTGP32 extends MetalPerformanceShaders.MPSMatrixRandom{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel destinationDataType
     * @paramLabel seed
     * @paramLabel distributionDescriptor
     */
    constructor(device: Metal.MTLDevice, destinationDataType: MetalPerformanceShaders.MPSDataType, seed: Swift.Int, distributionDescriptor: MetalPerformanceShaders.MPSMatrixRandomDistributionDescriptor);
    /**
     * @paramLabel on
     */
    synchronizeState(on: Metal.MTLCommandBuffer): void;
    /**
     * @paramLabel device
     * @paramLabel destinationDataType
     * @paramLabel seed
     */
    constructor(device: Metal.MTLDevice, destinationDataType: MetalPerformanceShaders.MPSDataType, seed: Swift.Int);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}