import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIFont{
    /**
     * Constants that describe the preferred styles for fonts.
     */
    export class TextStyle{
        /**
         * Creates a text style with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The font style for large titles.
         */
        static largeTitle: UIKit.UIFont.TextStyle
        /**
         * The font for first-level hierarchical headings.
         */
        static title1: UIKit.UIFont.TextStyle
        /**
         * The font for second-level hierarchical headings.
         */
        static title2: UIKit.UIFont.TextStyle
        /**
         * The font for third-level hierarchical headings.
         */
        static title3: UIKit.UIFont.TextStyle
        /**
         * The font for headings.
         */
        static headline: UIKit.UIFont.TextStyle
        /**
         * The font for subheadings.
         */
        static subheadline: UIKit.UIFont.TextStyle
        /**
         * The font for body text.
         */
        static body: UIKit.UIFont.TextStyle
        /**
         * The font for callouts.
         */
        static callout: UIKit.UIFont.TextStyle
        /**
         * The font for footnotes.
         */
        static footnote: UIKit.UIFont.TextStyle
        /**
         * The font for standard captions.
         */
        static caption1: UIKit.UIFont.TextStyle
        /**
         * The font for alternate captions.
         */
        static caption2: UIKit.UIFont.TextStyle
        metrics: UIKit.UIFontMetrics
    }
}