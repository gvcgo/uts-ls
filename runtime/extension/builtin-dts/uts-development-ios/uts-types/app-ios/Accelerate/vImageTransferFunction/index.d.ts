import * as CoreGraphics from 'CoreGraphics';
import * as Accelerate from 'Accelerate';

/**
 * A transfer function to convert from linear to nonlinear RGB.
 */
export class vImageTransferFunction{
    /**
     * Creates an empty transfer function structure.
     */
    constructor();
    /**
     * Creates an empty transfer function structure.
     * @paramLabel c0
     * @paramLabel c1
     * @paramLabel c2
     * @paramLabel c3
     * @paramLabel gamma
     * @paramLabel cutoff
     * @paramLabel c4
     * @paramLabel c5
     */
    constructor(c0: CoreGraphics.CGFloat, c1: CoreGraphics.CGFloat, c2: CoreGraphics.CGFloat, c3: CoreGraphics.CGFloat, gamma: CoreGraphics.CGFloat, cutoff: CoreGraphics.CGFloat, c4: CoreGraphics.CGFloat, c5: CoreGraphics.CGFloat);
}