import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The iOS interface environment for your app, including traits such as horizontal and vertical size class, display scale, and user interface idiom.
 */
export class UITraitCollection extends ObjectiveC.NSObject{
    /**
     * Creates a trait collection from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Queries whether a trait collection contains all of another trait collection’s values.
     * @paramLabel in
     */
    containsTraits(_in: UIKit.UITraitCollection): Swift.Bool;
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel traitsFrom
     */
    constructor(traitsFrom: UIKit.UITraitCollection[]);
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel userInterfaceIdiom
     */
    constructor(userInterfaceIdiom: UIKit.UIUserInterfaceIdiom);
    /**
     * The user interface idiom of the trait collection.
     */
    userInterfaceIdiom: UIKit.UIUserInterfaceIdiom
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel userInterfaceStyle
     */
    constructor(userInterfaceStyle: UIKit.UIUserInterfaceStyle);
    /**
     * The style associated with the user interface.
     */
    userInterfaceStyle: UIKit.UIUserInterfaceStyle
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel layoutDirection
     */
    constructor(layoutDirection: UIKit.UITraitEnvironmentLayoutDirection);
    /**
     * The layout direction associated with the current environment.
     */
    layoutDirection: UIKit.UITraitEnvironmentLayoutDirection
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel displayScale
     */
    constructor(displayScale: CoreGraphics.CGFloat);
    /**
     * The display scale of the trait collection.
     */
    displayScale: CoreGraphics.CGFloat
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel horizontalSizeClass
     */
    constructor(horizontalSizeClass: UIKit.UIUserInterfaceSizeClass);
    /**
     * The horizontal size class of the trait collection.
     */
    horizontalSizeClass: UIKit.UIUserInterfaceSizeClass
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel verticalSizeClass
     */
    constructor(verticalSizeClass: UIKit.UIUserInterfaceSizeClass);
    /**
     * The vertical size class of the trait collection.
     */
    verticalSizeClass: UIKit.UIUserInterfaceSizeClass
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel forceTouchCapability
     */
    constructor(forceTouchCapability: UIKit.UIForceTouchCapability);
    /**
     * The force touch capability value of the trait collection.
     */
    forceTouchCapability: UIKit.UIForceTouchCapability
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel preferredContentSizeCategory
     */
    constructor(preferredContentSizeCategory: UIKit.UIContentSizeCategory);
    /**
     * The font sizing option preferred by the user.
     */
    preferredContentSizeCategory: UIKit.UIContentSizeCategory
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel displayGamut
     */
    constructor(displayGamut: UIKit.UIDisplayGamut);
    /**
     * The gamut of the current display. 
     */
    displayGamut: UIKit.UIDisplayGamut
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel accessibilityContrast
     */
    constructor(accessibilityContrast: UIKit.UIAccessibilityContrast);
    /**
     * The accessibility contrast associated with the current environment.
     */
    accessibilityContrast: UIKit.UIAccessibilityContrast
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel userInterfaceLevel
     */
    constructor(userInterfaceLevel: UIKit.UIUserInterfaceLevel);
    /**
     * The elevation level of the interface.
     */
    userInterfaceLevel: UIKit.UIUserInterfaceLevel
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel legibilityWeight
     */
    constructor(legibilityWeight: UIKit.UILegibilityWeight);
    /**
     * The font weight to apply to text.
     */
    legibilityWeight: UIKit.UILegibilityWeight
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel activeAppearance
     */
    constructor(activeAppearance: UIKit.UIUserInterfaceActiveAppearance);
    /**
     * A property that indicates whether the user interface has an active appearance.
     */
    activeAppearance: UIKit.UIUserInterfaceActiveAppearance
    /**
     * Creates a trait collection from data in an unarchiver.
     * @paramLabel toolbarItemPresentationSize
     */
    constructor(toolbarItemPresentationSize: UIKit.UINSToolbarItemPresentationSize);
    /**
     * The presentation size of a toolbar item in an AppKit toolbar.
     */
    toolbarItemPresentationSize: UIKit.UINSToolbarItemPresentationSize
    /**
     * The complete set of traits for the current environment. 
     */
    static current: UIKit.UITraitCollection
    /**
     * Executes custom code using the traits of the current trait collection.
     * @paramLabel _
     */
    performAsCurrent(param1: (param0: void)=> void): void;
    /**
     * Queries whether changing between the specified and current trait collections would affect color values. 
     * @paramLabel comparedTo
     */
    hasDifferentColorAppearance(comparedTo: UIKit.UITraitCollection): Swift.Bool;
    /**
     * An image configuration object compatible with this trait collection. 
     */
    imageConfiguration: UIKit.UIImage.Configuration
}