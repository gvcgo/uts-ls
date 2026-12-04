export * from "./Indicator"
export * from "./MacIdiomStyle"
export * from "./CornerStyle"
export * from "./TitleAlignment"
export * from "./Size"

import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIButton{
    /**
     * A configuration that specifies the appearance and behavior of a button and its contents.
     */
    export class Configuration{
        /**
         * Creates a configuration for a button with a transparent background.
         */
        static plain(): UIKit.UIButton.Configuration;
        /**
         * Creates a configuration for a button with a tinted background color.
         */
        static tinted(): UIKit.UIButton.Configuration;
        /**
         * Creates a configuration for a button with a gray background.
         */
        static gray(): UIKit.UIButton.Configuration;
        /**
         * Creates a configuration for a button with a background filled with the button’s tint color.
         */
        static filled(): UIKit.UIButton.Configuration;
        /**
         * Creates a configuration for a button that has a borderless style.
         */
        static borderless(): UIKit.UIButton.Configuration;
        /**
         * Creates a configuration for a button that has a bordered style.
         */
        static bordered(): UIKit.UIButton.Configuration;
        /**
         * Creates a configuration for a button that has a tinted, bordered style.
         */
        static borderedTinted(): UIKit.UIButton.Configuration;
        /**
         * Creates a configuration for a button that has a prominent, bordered style.
         */
        static borderedProminent(): UIKit.UIButton.Configuration;
        /**
         * Returns a copy of the configuration, updated for the given button.
         * @paramLabel for
         */
        updated(_for: UIKit.UIButton): UIKit.UIButton.Configuration;
        /**
         * The configuration to customize the button background.
         */
        background: UIKit.UIBackgroundConfiguration
        /**
         * The button style that controls the display behavior of the background corner radius.
         */
        cornerStyle: UIKit.UIButton.Configuration.CornerStyle
        /**
         * A size that requests a preferred size for the button.
         */
        buttonSize: UIKit.UIButton.Configuration.Size
        /**
         * The style to use when this button appears in macOS.
         */
        macIdiomStyle: UIKit.UIButton.Configuration.MacIdiomStyle
        /**
         * The untransformed color for foreground views.
         */
        baseForegroundColor: UIKit.UIColor
        /**
         * The untransformed color for background views.
         */
        baseBackgroundColor: UIKit.UIColor
        /**
         * The foreground image the button displays.
         */
        image: UIKit.UIImage
        /**
         * A block that transforms the image color when the button state changes.
         */
        imageColorTransformer: UIKit.UIConfigurationColorTransformer
        /**
         * A requested configuration object for the button symbol image.
         */
        preferredSymbolConfigurationForImage: UIKit.UIImage.SymbolConfiguration
        /**
         * A Boolean value that determines whether the button displays an activity indicator instead of an image.
         */
        showsActivityIndicator: Swift.Bool
        /**
         * The color transformer for resolving the color of the activity indicator.
         */
        activityIndicatorColorTransformer: UIKit.UIConfigurationColorTransformer
        /**
         * The text of the title label the button displays.
         */
        title: Swift.String
        /**
         * The text and style attributes for the button’s title label.
         */
        attributedTitle: Foundation.AttributedString
        /**
         * A structure to update the attributed title when the button state changes.
         */
        titleTextAttributesTransformer: UIKit.UIConfigurationTextAttributesTransformer
        /**
         * The text the subtitle label of the button displays.
         */
        subtitle: Swift.String
        /**
         * The text and style attributes for the button’s subtitle label.
         */
        attributedSubtitle: Foundation.AttributedString
        /**
         * A structure to update the attributed subtitle when the button state changes.
         */
        subtitleTextAttributesTransformer: UIKit.UIConfigurationTextAttributesTransformer
        /**
         * The style of the indicator that appears on the button.
         */
        indicator: UIKit.UIButton.Configuration.Indicator
        /**
         * The color transformer for resolving the indicator color.
         */
        indicatorColorTransformer: UIKit.UIConfigurationColorTransformer
        /**
         * The distance from the button’s content area to its bounds.
         */
        contentInsets: UIKit.NSDirectionalEdgeInsets
        /**
         * Restores the default content insets.
         */
        setDefaultContentInsets(): void;
        /**
         * The edge against which the button places the image.
         */
        imagePlacement: UIKit.NSDirectionalRectEdge
        /**
         * The distance between the button’s image and text.
         */
        imagePadding: CoreGraphics.CGFloat
        /**
         * The distance between the title and subtitle labels.
         */
        titlePadding: CoreGraphics.CGFloat
        /**
         * The text alignment the button uses to lay out the title and subtitle.
         */
        titleAlignment: UIKit.UIButton.Configuration.TitleAlignment
        /**
         * A Boolean value that determines whether the style automatically updates when the button is in a selected state.
         */
        automaticallyUpdateForSelection: Swift.Bool
        /**
         * Hashes the essential components of the button configuration by feeding them into the given hash function.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value of the configuration.
         */
        hashValue: Swift.Int
    }
}