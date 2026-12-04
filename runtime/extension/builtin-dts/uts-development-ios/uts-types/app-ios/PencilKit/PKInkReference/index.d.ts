import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as PencilKit from 'PencilKit';

/**
 * Provides a description of the creation and rendering of marks on a canvas.
 */
export class PKInkReference extends ObjectiveC.NSObject{
    /**
     * Create a new ink, specifying its type, color.
     * @paramLabel inkType
     * @paramLabel color
     */
    constructor(inkType: PencilKit.__PKInkType, color: UIKit.UIColor);
    /**
     * The type of ink, such as pen or pencil, as defined in the 
 enumeration.
     */
    inkType: PencilKit.__PKInkType
    /**
     * The base color for this ink.
     */
    color: UIKit.UIColor
    /**
     * Create a new ink, specifying its type, color.
     */
    constructor();
}