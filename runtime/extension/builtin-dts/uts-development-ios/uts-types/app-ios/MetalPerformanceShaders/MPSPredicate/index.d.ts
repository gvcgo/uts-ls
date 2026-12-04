import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export class MPSPredicate extends ObjectiveC.NSObject{
    predicateBuffer: Metal.MTLBuffer
    predicateOffset: Swift.Int
    /**
     * @paramLabel buffer
     * @paramLabel offset
     */
    constructor(buffer: Metal.MTLBuffer, offset: Swift.Int);
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    constructor();
}