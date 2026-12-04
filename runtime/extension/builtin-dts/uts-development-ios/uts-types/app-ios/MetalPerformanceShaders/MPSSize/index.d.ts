import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A size of a region in an image.
 */
export class MPSSize{
    constructor();
    /**
     * @paramLabel width
     * @paramLabel height
     * @paramLabel depth
     */
    constructor(width: Swift.Double, height: Swift.Double, depth: Swift.Double);
}