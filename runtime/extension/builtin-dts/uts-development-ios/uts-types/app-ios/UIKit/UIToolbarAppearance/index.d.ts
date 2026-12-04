import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object for customizing the appearance of a toolbar.
 */
export class UIToolbarAppearance extends UIKit.UIBarAppearance{
    /**
     * The appearance attributes for plain bar button items in the toolbar.
     */
    buttonAppearance: UIKit.UIBarButtonItemAppearance
    /**
     * The appearance attributes for Done buttons.
     */
    doneButtonAppearance: UIKit.UIBarButtonItemAppearance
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