export * from "./TextProperties"
export * from "./ImageProperties"

import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A content configuration for a list-based content view.
 */
export class UIListContentConfiguration{
    /**
     * Creates the default configuration you use to style a cell in a list.
     */
    static cell(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a cell that’s in a list and contains subtitle text.
     */
    static subtitleCell(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a cell that’s in a list and contains side-by-side value text.
     */
    static valueCell(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a header in a plain list.
     */
    static plainHeader(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a footer in a plain list.
     */
    static plainFooter(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a header in a grouped list.
     */
    static groupedHeader(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a footer in a grouped list.
     */
    static groupedFooter(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a prominent header in an inset grouped list.
     */
    static prominentInsetGroupedHeader(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style an extra prominent header in an inset grouped list.
     */
    static extraProminentInsetGroupedHeader(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a cell in a sidebar list.
     */
    static sidebarCell(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a cell that’s in a sidebar list and contains subtitle text.
     */
    static sidebarSubtitleCell(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a cell in an accompanied sidebar list.
     */
    static accompaniedSidebarCell(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a cell that’s in an accompanied sidebar list and contains subtitle text.
     */
    static accompaniedSidebarSubtitleCell(): UIKit.UIListContentConfiguration;
    /**
     * Creates the default configuration you use to style a header in a sidebar list.
     */
    static sidebarHeader(): UIKit.UIListContentConfiguration;
    /**
     * Creates a new instance of the content view using the configuration.
     */
    makeContentView(): UIKit.UIView;
    /**
     * Generates a configuration for the specified state by applying the configuration’s default values for that state to any properties that you don’t customize.
     * @paramLabel for
     */
    updated(_for: UIKit.UIConfigurationState): UIKit.UIListContentConfiguration;
    /**
     * The image to display.
     */
    image: UIKit.UIImage
    /**
     * Properties for configuring the image.
     */
    imageProperties: UIKit.UIListContentConfiguration.ImageProperties
    /**
     * The primary text.
     */
    text: Swift.String
    /**
     * An attributed variant of the primary text.
     */
    attributedText: Foundation.NSAttributedString
    /**
     * Properties for configuring the primary text.
     */
    textProperties: UIKit.UIListContentConfiguration.TextProperties
    /**
     * The secondary text.
     */
    secondaryText: Swift.String
    /**
     * An attributed variant of the secondary text.
     */
    secondaryAttributedText: Foundation.NSAttributedString
    /**
     * Properties for configuring the secondary text.
     */
    secondaryTextProperties: UIKit.UIListContentConfiguration.TextProperties
    /**
     * A Boolean value that detemines whether the content view preserves the layout margins that it inherits from its superview on the horizontal or vertical axes.
     */
    axesPreservingSuperviewLayoutMargins: UIKit.UIAxis
    /**
     * The margins between the content and the edges of the content view. 
     */
    directionalLayoutMargins: UIKit.NSDirectionalEdgeInsets
    /**
     * A Boolean value that detemines whether the configuration positions the text and secondary text side by side.
     */
    prefersSideBySideTextAndSecondaryText: Swift.Bool
    /**
     * The padding between the image and text.
     */
    imageToTextPadding: CoreGraphics.CGFloat
    /**
     * The minimum horizontal padding between the text and secondary text.
     */
    textToSecondaryTextHorizontalPadding: CoreGraphics.CGFloat
    /**
     * The vertical padding between the text and secondary text.
     */
    textToSecondaryTextVerticalPadding: CoreGraphics.CGFloat
    /**
     * Hashes the essential components of the list content configuration by feeding them into the hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of the instance.
     */
    description: Swift.String
    /**
     * A textual representation of the instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The custom mirror for the instance.
     */
    customMirror: Swift.Mirror
}