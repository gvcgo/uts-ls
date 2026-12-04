import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A displayable resource that can be rendered or written to. 
 */
export interface MTLDrawable<MTLDrawable> extends NSObjectProtocol{
    /**
     * Presents the drawable onscreen at a specific host time.
     */
    present<MTLDrawable>(): void;
    /**
     * Presents the drawable onscreen at a specific host time.
     * @paramLabel at
     */
    present<MTLDrawable>(at: Swift.Double): void;
    /**
     * Presents the drawable onscreen at a specific host time.
     * @paramLabel afterMinimumDuration
     */
    present<MTLDrawable>(afterMinimumDuration: Swift.Double): void;
    /**
     * Registers a block of code to be called immediately after the drawable is presented.
     * @paramLabel _
     */
    addPresentedHandler<MTLDrawable>(param1: (param0: (Metal.MTLDrawable))=> void): void;
    /**
     * The host time, in seconds, when the drawable was displayed onscreen.
     */
    presentedTime: Swift.Double
    /**
     * A positive integer that identifies the drawable.
     */
    drawableID: Swift.Int
}