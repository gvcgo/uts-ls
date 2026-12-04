export * from "./InkType"

import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as PencilKit from 'PencilKit';

/**
 * A structure that defines the drawing characteristics (width, color, pen style) to use when drawing lines on a canvas view.
 */
export class PKInkingTool{
    /**
     * Create an inking tool with the specified ink and width.
     * @paramLabel _
     * @paramLabel color
     * @paramLabel width
     */
    constructor(param1: PencilKit.PKInkingTool.InkType, color: UIKit.UIColor, width: CoreGraphics.CGFloat);
    /**
     * The color of the ink.
     */
    color: UIKit.UIColor
    /**
     * Convert a color from one user interface style to another.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel to
     */
    static convertColor(param1: UIKit.UIColor, from: UIKit.UIUserInterfaceStyle, to: UIKit.UIUserInterfaceStyle): UIKit.UIColor;
    /**
     * The width of the ink.
     */
    width: CoreGraphics.CGFloat
    /**
     * The tool type that determines the shape of the rendered content.
     */
    inkType: PencilKit.PKInkingTool.InkType
    /**
     * Create an inking tool with the specified ink and width.
     * @paramLabel ink
     * @paramLabel width
     */
    constructor(ink: PencilKit.PKInk, width: CoreGraphics.CGFloat);
    /**
     * The ink used by this inking tool.
     */
    ink: PencilKit.PKInk
}