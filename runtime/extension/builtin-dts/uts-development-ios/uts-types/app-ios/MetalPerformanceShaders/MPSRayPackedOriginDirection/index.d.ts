import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSRayPackedOriginDirection{
    constructor();
    /**
     * @paramLabel origin
     * @paramLabel direction
     */
    constructor(origin: MetalPerformanceShaders._MPSPackedFloat3, direction: MetalPerformanceShaders._MPSPackedFloat3);
}