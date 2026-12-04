import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An acceleration structure built over triangles.
 */
export class MPSTriangleAccelerationStructure extends MetalPerformanceShaders.MPSPolygonAccelerationStructure{
    triangleCount: Swift.Int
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
     * @paramLabel group
     */
    constructor(group: MetalPerformanceShaders.MPSAccelerationStructureGroup);
    /**
     * @paramLabel coder
     * @paramLabel group
     */
    constructor(coder: Foundation.NSCoder, group: MetalPerformanceShaders.MPSAccelerationStructureGroup);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}