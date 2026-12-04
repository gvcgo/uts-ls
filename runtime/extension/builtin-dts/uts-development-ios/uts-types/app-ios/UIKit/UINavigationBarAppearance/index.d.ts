import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object for customizing the appearance of a navigation bar.
 */
export class UINavigationBarAppearance extends UIKit.UIBarAppearance{
    /**
     * String attributes to apply to the text of a standard-size title.
     */
    titleTextAttributes: 
    /**
     * The distance, in points, by which to offset the title horizontally and vertically.
     */
    titlePositionAdjustment: UIKit.UIOffset
    /**
     * String attributes to apply to the text of a large-size title.
     */
    largeTitleTextAttributes: 
    /**
     * The appearance attributes for plain bar button items in the navigation bar.
     */
    buttonAppearance: UIKit.UIBarButtonItemAppearance
    /**
     * The appearance attributes for Done buttons.
     */
    doneButtonAppearance: UIKit.UIBarButtonItemAppearance
    /**
     * The appearance attributes for the back button.
     */
    backButtonAppearance: UIKit.UIBarButtonItemAppearance
    /**
     * The image to display on the leading edge of the back button.
     */
    backIndicatorImage: UIKit.UIImage
    /**
     * The image for masking content flowing under the back indicator image during push and pop transitions.
     */
    backIndicatorTransitionMaskImage: UIKit.UIImage
    /**
     * Sets the back button indicator image and its transition mask.
     * @paramLabel _
     * @paramLabel transitionMaskImage
     */
    setBackIndicatorImage(param1: UIKit.UIImage, transitionMaskImage: UIKit.UIImage): void;
    constructor();
    /**
     * @paramLabel idiom
     */
    constructor(idiom: UIKit.UIUserInterfaceIdiom);
    /**
     * @paramLabel barAppearance
     */
    constructor(barAppearance: UIKit.UIBarAppearance);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}