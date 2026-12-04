import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A layer that provides simple text layout and rendering of plain or attributed strings. 
 */
export class CATextLayer extends QuartzCore.CALayer{
    /**
     * The text to be rendered by the receiver.
     */
    string: any
    /**
     * The font used to render the receiver’s text.
     */
    font: AnyObject
    /**
     * The font size used to render the receiver’s text. Animatable.
     */
    fontSize: CoreGraphics.CGFloat
    /**
     * The color used to render the receiver’s text. Animatable.
     */
    foregroundColor: CoreGraphics.CGColor
    /**
     * Determines whether the text is wrapped to fit within the receiver’s bounds.
     */
    isWrapped: Swift.Bool
    /**
     * Determines how the text is truncated to fit within the receiver’s bounds.
     */
    truncationMode: QuartzCore.CATextLayerTruncationMode
    /**
     * Determines how individual lines of text are horizontally aligned within the receiver’s bounds.
     */
    alignmentMode: QuartzCore.CATextLayerAlignmentMode
    /**
     * Determines whether to allow subpixel quantization for the graphics context used for text rendering. 
     */
    allowsFontSubpixelQuantization: Swift.Bool
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}