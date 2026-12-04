import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A position in an image used as the source origin.
 */
export class MPSOrigin{
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: Swift.Double, y: Swift.Double, z: Swift.Double);
}