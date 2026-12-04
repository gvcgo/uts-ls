import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';

/**
 * An encapsulation of a render task's timing, passes, and pixels processed.
 */
export class CIRenderInfo extends ObjectiveC.NSObject{
    /**
     * The amount of time a render spent executing kernels.
     */
    kernelExecutionTime: Swift.Double
    /**
     * The number of passes the render took.
     */
    passCount: Swift.Int
    /**
     * The number of pixels the render produced executing kernels.
     */
    pixelsProcessed: Swift.Int
    constructor();
}