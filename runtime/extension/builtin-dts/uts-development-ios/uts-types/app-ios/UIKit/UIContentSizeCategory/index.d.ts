import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that indicate the preferred size of your content.
 */
export class UIContentSizeCategory{
    /**
     * Creates a content size category from the specified SwiftUI Dynamic Type size.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An unspecified font size.
     */
    static unspecified: UIKit.UIContentSizeCategory
    /**
     * An extra-small font.
     */
    static extraSmall: UIKit.UIContentSizeCategory
    /**
     * A small font.
     */
    static small: UIKit.UIContentSizeCategory
    /**
     * A medium-sized font.
     */
    static medium: UIKit.UIContentSizeCategory
    /**
     * A large font.
     */
    static large: UIKit.UIContentSizeCategory
    /**
     * An extra-large font. 
     */
    static extraLarge: UIKit.UIContentSizeCategory
    /**
     * A font that is larger than the extra-large font but smaller than the largest font size available.
     */
    static extraExtraLarge: UIKit.UIContentSizeCategory
    /**
     * The largest font size.
     */
    static extraExtraExtraLarge: UIKit.UIContentSizeCategory
    /**
     * A medium font size that reflects the current accessibility settings.
     */
    static accessibilityMedium: UIKit.UIContentSizeCategory
    /**
     * A large font size that reflects the current accessibility settings.
     */
    static accessibilityLarge: UIKit.UIContentSizeCategory
    /**
     * An extra-large font size that reflects the current accessibility settings.
     */
    static accessibilityExtraLarge: UIKit.UIContentSizeCategory
    /**
     * A font that is larger than the extra-large font but not the largest available, reflecting the current accessibility settings.
     */
    static accessibilityExtraExtraLarge: UIKit.UIContentSizeCategory
    /**
     * The largest font size that reflects the current accessibility settings.
     */
    static accessibilityExtraExtraExtraLarge: UIKit.UIContentSizeCategory
    /**
     * A notification that posts when the user changes the preferred content size setting. 
     */
    static didChangeNotification: Foundation.NSNotification.Name
    /**
     * A key that reflects the new preferred content size.
     */
    static newValueUserInfoKey: Swift.String
    /**
     * A Boolean value that indicates whether the content size category is associated with accessibility. 
     */
    isAccessibilityCategory: Swift.Bool
}