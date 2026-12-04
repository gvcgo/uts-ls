import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphDevice extends ObjectiveC.NSObject{
    type: MetalPerformanceShadersGraph.MPSGraphDeviceType
    metalDevice: Metal.MTLDevice
    /**
     * @paramLabel mtlDevice
     */
    constructor(mtlDevice: Metal.MTLDevice);
    constructor();
}