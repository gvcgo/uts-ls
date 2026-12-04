import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A layer that displays scrollable content larger than its own bounds.
 */
export class CAScrollLayer extends QuartzCore.CALayer{
    /**
     * Scroll the contents of the receiver to ensure that the rectangle is visible.
     * @paramLabel to
     */
    scroll(to: CoreFoundation.CGPoint): void;
    /**
     * Scroll the contents of the receiver to ensure that the rectangle is visible.
     * @paramLabel to
     */
    scroll(to: CoreFoundation.CGRect): void;
    /**
     * Defines the axes in which the layer may be scrolled.
     */
    scrollMode: QuartzCore.CAScrollLayerScrollMode
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}