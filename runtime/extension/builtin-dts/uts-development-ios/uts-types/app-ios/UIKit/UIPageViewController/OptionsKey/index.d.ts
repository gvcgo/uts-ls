import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIPageViewController{
    /**
     * Keys for creating the page view controller.
     */
    export class OptionsKey{
        /**
         * Creates a page view controller options structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Location of the spine.
         */
        static spineLocation: UIKit.UIPageViewController.OptionsKey
        /**
         * Space between pages, in points.
         */
        static interPageSpacing: UIKit.UIPageViewController.OptionsKey
    }
}