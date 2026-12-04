import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * A group of acceleration structures.
 */
export class MPSAccelerationStructureGroup extends ObjectiveC.NSObject{
    device: Metal.MTLDevice
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
}