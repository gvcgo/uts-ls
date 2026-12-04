import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A shape style that fills a shape by repeating a region of an image.
 */
export class ImagePaint{
    /**
     * The image to be drawn.
     */
    image: SwiftUI.Image
    /**
     * A unit-space rectangle defining how much of the source image to draw.
     */
    sourceRect: CoreFoundation.CGRect
    /**
     * A scale factor applied to the image while being drawn.
     */
    scale: CoreGraphics.CGFloat
    /**
     * Creates a shape-filling shape style.
     * @paramLabel image
     * @paramLabel sourceRect
     * @paramLabel scale
     */
    constructor(image: SwiftUI.Image, sourceRect: CoreFoundation.CGRect, scale: CoreGraphics.CGFloat);
}