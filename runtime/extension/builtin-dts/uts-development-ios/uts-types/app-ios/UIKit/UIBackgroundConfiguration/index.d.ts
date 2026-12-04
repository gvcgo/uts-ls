import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A configuration that describes a specific background appearance.
 */
export class UIBackgroundConfiguration{
    /**
     * Creates an empty background configuration with a transparent background and no default styling.
     */
    static clear(): UIKit.UIBackgroundConfiguration;
    /**
     * Creates the default configuration you use to style a cell in a plain list.
     */
    static listPlainCell(): UIKit.UIBackgroundConfiguration;
    /**
     * Creates the default configuration you use to style a plain list header or footer.
     */
    static listPlainHeaderFooter(): UIKit.UIBackgroundConfiguration;
    /**
     * Creates the default configuration you use to style a cell in a grouped list.
     */
    static listGroupedCell(): UIKit.UIBackgroundConfiguration;
    /**
     * Creates the default configuration you use to style a grouped list header or footer.
     */
    static listGroupedHeaderFooter(): UIKit.UIBackgroundConfiguration;
    /**
     * Creates the default configuration you use to style a sidebar list header.
     */
    static listSidebarHeader(): UIKit.UIBackgroundConfiguration;
    /**
     * Creates the default configuration you use to style a cell in a sidebar list.
     */
    static listSidebarCell(): UIKit.UIBackgroundConfiguration;
    /**
     * Creates the default configuration you use to style a cell in an accompanied sidebar list.
     */
    static listAccompaniedSidebarCell(): UIKit.UIBackgroundConfiguration;
    /**
     * Generates a configuration for the specified state by applying the configuration’s default values for that state to any properties that you haven’t customized.
     * @paramLabel for
     */
    updated(_for: UIKit.UIConfigurationState): UIKit.UIBackgroundConfiguration;
    /**
     * A custom view for the background.
     */
    customView: UIKit.UIView
    /**
     * The preferred corner radius, using a continuous corner curve, for the background and stroke.
     */
    cornerRadius: CoreGraphics.CGFloat
    /**
     * The insets (or outsets, if negative) for the background and stroke, relative to the edges of the containing view.
     */
    backgroundInsets: UIKit.NSDirectionalEdgeInsets
    /**
     * The edges on which the configuration adds the containing view’s layout margins to the background insets.
     */
    edgesAddingLayoutMarginsToBackgroundInsets: UIKit.NSDirectionalRectEdge
    /**
     * The color of the background.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The color transformer for resolving the background color.
     */
    backgroundColorTransformer: UIKit.UIConfigurationColorTransformer
    /**
     * Generates the resolved background color for the specified tint color, using the background color and color transformer.
     * @paramLabel for
     */
    resolvedBackgroundColor(_for: UIKit.UIColor): UIKit.UIColor;
    /**
     * The visual effect that the configuration applies to the background.
     */
    visualEffect: UIKit.UIVisualEffect
    /**
     * The image displayed in the view’s background.
     */
    image: UIKit.UIImage
    /**
     * A property that determines the layout of a background image in a view when its bounds change.
     */
    imageContentMode: UIKit.UIView.ContentMode
    /**
     * The color of the stroke.
     */
    strokeColor: UIKit.UIColor
    /**
     * The color transformer for resolving the stroke color.
     */
    strokeColorTransformer: UIKit.UIConfigurationColorTransformer
    /**
     * Generates the resolved stroke color for the specified tint color, using the stroke color and color transformer.
     * @paramLabel for
     */
    resolvedStrokeColor(_for: UIKit.UIColor): UIKit.UIColor;
    /**
     * The width of the stroke.
     */
    strokeWidth: CoreGraphics.CGFloat
    /**
     * The outset (or inset, if negative) for the stroke.
     */
    strokeOutset: CoreGraphics.CGFloat
    /**
     * Hashes the essential components of the background configuration by feeding them into the hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
}