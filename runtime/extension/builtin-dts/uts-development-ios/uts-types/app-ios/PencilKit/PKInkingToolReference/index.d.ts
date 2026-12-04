import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as PencilKit from 'PencilKit';

/**
 * An object that defines the drawing characteristics (width, color, pen style) to use when drawing lines on a canvas view.
 */
export class PKInkingToolReference extends PencilKit.__PKTool{
    /**
     * Create an inking tool with the specified ink and width.
     * @paramLabel inkType
     * @paramLabel color
     * @paramLabel width
     */
    constructor(inkType: PencilKit.__PKInkType, color: UIKit.UIColor, width: CoreGraphics.CGFloat);
    /**
     * Create an inking tool with the specified ink and width.
     * @paramLabel inkType
     * @paramLabel color
     */
    constructor(inkType: PencilKit.__PKInkType, color: UIKit.UIColor);
    /**
     * Create an inking tool with the specified ink and width.
     * @paramLabel ink
     * @paramLabel width
     */
    constructor(ink: PencilKit.PKInk, width: CoreGraphics.CGFloat);
    /**
     * Returns the default line width for the specified tool type.
     * @paramLabel forInkType
     */
    static defaultWidth(forInkType: PencilKit.__PKInkType): CoreGraphics.CGFloat;
    /**
     * Returns the minimum allowed line width for the specified tool type.
     * @paramLabel forInkType
     */
    static minimumWidth(forInkType: PencilKit.__PKInkType): CoreGraphics.CGFloat;
    /**
     * Returns the maximum allowed line width for the specified tool type.
     * @paramLabel forInkType
     */
    static maximumWidth(forInkType: PencilKit.__PKInkType): CoreGraphics.CGFloat;
    /**
     * The tool type that determines the shape of the rendered content.
     */
    inkType: PencilKit.__PKInkType
    /**
     * The color of the ink.
     */
    color: UIKit.UIColor
    /**
     * Converts a color from one user interface style to another.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel to
     */
    static convert(param1: UIKit.UIColor, from: UIKit.UIUserInterfaceStyle, to: UIKit.UIUserInterfaceStyle): UIKit.UIColor;
    /**
     * The base line width for new content.
     */
    width: CoreGraphics.CGFloat
    /**
     * The ink that this tool creates strokes with.
     */
    ink: PencilKit.PKInk
}