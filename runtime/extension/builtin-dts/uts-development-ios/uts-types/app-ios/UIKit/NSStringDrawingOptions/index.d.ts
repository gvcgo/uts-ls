import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that specify the rendering options for drawing a string.
 */
export class NSStringDrawingOptions{
    /**
     * Creates a structure that specifies the rendering options for drawing a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * Uses the line fragment origin instead of the baseline origin.
     */
    static usesLineFragmentOrigin: UIKit.NSStringDrawingOptions
    /**
     * Uses the font leading for calculating line heights.
     */
    static usesFontLeading: UIKit.NSStringDrawingOptions
    /**
     * Uses image glyph bounds instead of typographic bounds.
     */
    static usesDeviceMetrics: UIKit.NSStringDrawingOptions
    /**
     * Truncates and adds the ellipsis character to the last visible line if the text doesn’t fit into the specified bounds.
     */
    static truncatesLastVisibleLine: UIKit.NSStringDrawingOptions
}