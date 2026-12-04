import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A data object containing the specific customizations for a bar button item in a particular state.
 */
export class UIBarButtonItemStateAppearance extends ObjectiveC.NSObject{
    /**
     * String attributes to apply to the text of the bar button item’s title.
     */
    titleTextAttributes: 
    /**
     * The additional amount by which to offset the title horizontally and vertically.
     */
    titlePositionAdjustment: UIKit.UIOffset
    /**
     * A background image to display around the button.
     */
    backgroundImage: UIKit.UIImage
    /**
     * The distance, in points, by which to offset the background image horizontally and vertically.
     */
    backgroundImagePositionAdjustment: UIKit.UIOffset
}