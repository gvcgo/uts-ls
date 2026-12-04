import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A content view for displaying list-based content.
 */
export class UIListContentView extends UIKit.UIView{
    /**
     * Creates a list content view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A guide for positioning the primary text in the content view.
     */
    textLayoutGuide: UIKit.UILayoutGuide
    /**
     * A guide for positioning the secondary text in the content view.
     */
    secondaryTextLayoutGuide: UIKit.UILayoutGuide
    /**
     * A guide for positioning the image in the content view.
     */
    imageLayoutGuide: UIKit.UILayoutGuide
    /**
     * Determines whether the view is compatible with the provided configuration.
     * @paramLabel _
     */
    supports(param1: UIKit.UIContentConfiguration): Swift.Bool;
    /**
     * The current configuration of the view.
     */
    configuration: UIKit.UIContentConfiguration
    /**
     * Creates a list content view from data in an unarchiver.
     * @paramLabel configuration
     */
    constructor(configuration: UIKit.UIListContentConfiguration);
}