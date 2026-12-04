import * as UIKit from 'UIKit';
import * as PencilKit from 'PencilKit';

/**
 * A structure that represents an ink that specifies its type, color, and width.
 */
export class PKInk{
    /**
     * Creates a new ink, specifying its type and color.
     * @paramLabel _
     * @paramLabel color
     */
    constructor(param1: PencilKit.PKInkingTool.InkType, color: UIKit.UIColor);
    /**
     * The line presentation to use for this Ink.
     */
    inkType: PencilKit.PKInkingTool.InkType
    /**
     * The color of this ink.
     */
    color: UIKit.UIColor
}