import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A transform matrix for explicit resampling control with a Lanczos kernel.
 */
export class MPSScaleTransform{
    constructor();
    /**
     * @paramLabel scaleX
     * @paramLabel scaleY
     * @paramLabel translateX
     * @paramLabel translateY
     */
    constructor(scaleX: Swift.Double, scaleY: Swift.Double, translateX: Swift.Double, translateY: Swift.Double);
}