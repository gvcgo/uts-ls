import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that specifies properties used by a loss data descriptor.
 */
export class MPSCNNLossDataDescriptor extends ObjectiveC.NSObject{
    layout: MetalPerformanceShaders.MPSDataLayout
    size: Metal.MTLSize
    bytesPerRow: Swift.Int
    bytesPerImage: Swift.Int
    /**
     * @paramLabel data
     * @paramLabel layout
     * @paramLabel size
     */
    constructor(data: Foundation.Data, layout: MetalPerformanceShaders.MPSDataLayout, size: Metal.MTLSize);
}