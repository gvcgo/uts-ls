import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines a pixel aspect ratio for a rendering context.
 */
export class AVPixelAspectRatio{
    /**
     * Creates a pixel aspect ratio with horizontal and vertical spacing values.
     */
    constructor();
    /**
     * Creates a pixel aspect ratio with horizontal and vertical spacing values.
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     */
    constructor(horizontalSpacing: Swift.Int, verticalSpacing: Swift.Int);
}