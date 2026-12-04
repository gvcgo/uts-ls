export * from "./Configuration"
export * from "./Role"
export * from "./ButtonType"

import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A control that executes your custom code in response to user interactions.
 */
export class UIButton extends UIKit.UIControl{
    /**
     * Creates a new button with the specified configuration and registers the primary action event.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a new button with the specified configuration and registers the primary action event.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new button with the specified configuration and registers the primary action event.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * Creates a new button with the specified configuration and registers the primary action event.
     * @paramLabel type
     */
    constructor(type: UIKit.UIButton.ButtonType);
    /**
     * Creates and returns a system type button with specified image, target, and action.
     * @paramLabel with
     * @paramLabel target
     * @paramLabel action
     */
    static systemButton(_with: UIKit.UIImage, target: any, action: ObjectiveC.Selector): UIButton;
    /**
     * Requests the system update the button configuration.
     */
    setNeedsUpdateConfiguration(): void;
    /**
     * Updates button configuration in response to button state change.
     */
    updateConfiguration(): void;
    /**
     * A closure that executes when the button state changes.
     */
    configurationUpdateHandler: (param0: (UIKit.UIButton))=> void
    /**
     * A Boolean value that determines whether the button configuration changes when button’s state changes.
     */
    automaticallyUpdatesConfiguration: Swift.Bool
    /**
     * The tint color to apply to the button title and image.
     */
    tintColor: UIKit.UIColor
    /**
     * The button type.
     */
    buttonType: UIKit.UIButton.ButtonType
    /**
     * A Boolean value that indicates whether a pointer effect is active.
     */
    isHovered: Swift.Bool
    /**
     * A Boolean value that indicates whether the button menu is visible.
     */
    isHeld: Swift.Bool
    /**
     * The role of the button.
     */
    role: UIKit.UIButton.Role
    /**
     * A Boolean that enables pointer interaction.
     */
    isPointerInteractionEnabled: Swift.Bool
    /**
     * A menu that the button displays.
     */
    menu: UIKit.UIMenu
    /**
     * The preferred menu-element ordering strategy for the menu.
     */
    preferredMenuElementOrder: UIKit.UIContextMenuConfiguration.ElementOrder
    /**
     * A Boolean value that indicates whether the button tracks a selection, either through a menu or a toggle.
     */
    changesSelectionAsPrimaryAction: Swift.Bool
    /**
     * Sets the title to use for the specified state.
     * @paramLabel _
     * @paramLabel for
     */
    setTitle(param1: Swift.String, _for: UIKit.UIControl.State): void;
    /**
     * Sets the color of the title to use for the specified state.
     * @paramLabel _
     * @paramLabel for
     */
    setTitleColor(param1: UIKit.UIColor, _for: UIKit.UIControl.State): void;
    /**
     * Sets the color of the title shadow to use for the specified state.
     * @paramLabel _
     * @paramLabel for
     */
    setTitleShadowColor(param1: UIKit.UIColor, _for: UIKit.UIControl.State): void;
    /**
     * Sets the image to use for the specified state.
     * @paramLabel _
     * @paramLabel for
     */
    setImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Sets the background image to use for the specified button state.
     * @paramLabel _
     * @paramLabel for
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Sets the preferred symbol configuration for a button state.
     * @paramLabel _
     * @paramLabel forImageIn
     */
    setPreferredSymbolConfiguration(param1: UIKit.UIImage.SymbolConfiguration, forImageIn: UIKit.UIControl.State): void;
    /**
     * Sets the styled title to use for the specified state.
     * @paramLabel _
     * @paramLabel for
     */
    setAttributedTitle(param1: Foundation.NSAttributedString, _for: UIKit.UIControl.State): void;
    /**
     * Returns the title associated with the specified state.
     * @paramLabel for
     */
    title(_for: UIKit.UIControl.State): Swift.String;
    /**
     * Returns the title color used for a state.
     * @paramLabel for
     */
    titleColor(_for: UIKit.UIControl.State): UIKit.UIColor;
    /**
     * Returns the shadow color of the title used for a state.
     * @paramLabel for
     */
    titleShadowColor(_for: UIKit.UIControl.State): UIKit.UIColor;
    /**
     * Returns the image used for a button state.
     * @paramLabel for
     */
    image(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Returns the background image used for a button state.
     * @paramLabel for
     */
    backgroundImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Returns the preferred symbol configuration for a button state.
     * @paramLabel in
     */
    preferredSymbolConfigurationForImage(_in: UIKit.UIControl.State): UIKit.UIImage.SymbolConfiguration;
    /**
     * Returns the styled title associated with the specified state.
     * @paramLabel for
     */
    attributedTitle(_for: UIKit.UIControl.State): Foundation.NSAttributedString;
    /**
     * The current title that is displayed on the button.
     */
    currentTitle: Swift.String
    /**
     * The color used to display the title.
     */
    currentTitleColor: UIKit.UIColor
    /**
     * The color of the title’s shadow.
     */
    currentTitleShadowColor: UIKit.UIColor
    /**
     * The current image displayed on the button.
     */
    currentImage: UIKit.UIImage
    /**
     * The current background image displayed on the button.
     */
    currentBackgroundImage: UIKit.UIImage
    /**
     * The current symbol size, style, and weight.
     */
    currentPreferredSymbolConfiguration: UIKit.UIImage.SymbolConfiguration
    /**
     * The current styled title that is displayed on the button.
     */
    currentAttributedTitle: Foundation.NSAttributedString
    /**
     * A view that displays the value of the 
 property for a button.
     */
    titleLabel: UIKit.UILabel
    /**
     * The button’s image view.
     */
    imageView: UIKit.UIImageView
    /**
     * The label that displays the text of the subtitle.
     */
    subtitleLabel: UIKit.UILabel
    /**
     * Creates a new button with the specified configuration and registers the primary action event.
     */
    constructor();
    /**
     * The inset or outset margins for the rectangle surrounding all of the button’s content.
     */
    contentEdgeInsets: UIKit.UIEdgeInsets
    /**
     * The inset or outset margins for the rectangle around the button’s title text.
     */
    titleEdgeInsets: UIKit.UIEdgeInsets
    /**
     * The inset or outset margins for the rectangle around the button’s image.
     */
    imageEdgeInsets: UIKit.UIEdgeInsets
    /**
     * A Boolean value that determines whether the title shadow changes when the button is highlighted.
     */
    reversesTitleShadowWhenHighlighted: Swift.Bool
    /**
     * A Boolean value that determines whether the image changes when the button is highlighted.
     */
    adjustsImageWhenHighlighted: Swift.Bool
    /**
     * A Boolean value that determines whether the image changes when the button is disabled.
     */
    adjustsImageWhenDisabled: Swift.Bool
    /**
     * A Boolean value that determines whether tapping the button causes it to glow.
     */
    showsTouchWhenHighlighted: Swift.Bool
    /**
     * Returns the rectangle in which the receiver draws its background.
     * @paramLabel forBounds
     */
    backgroundRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the rectangle in which the receiver draws its entire content.
     * @paramLabel forBounds
     */
    contentRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the rectangle in which the receiver draws its title.
     * @paramLabel forContentRect
     */
    titleRect(forContentRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the rectangle in which the receiver draws its image.
     * @paramLabel forContentRect
     */
    imageRect(forContentRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * The style that determines how the button behaves.
     */
    behavioralStyle: UIKit.UIBehavioralStyle
    /**
     * The preferred behavioral style.
     */
    preferredBehavioralStyle: UIKit.UIBehavioralStyle
    /**
     * A closure that returns the pointer style to use when the pointer hovers over the button.
     */
    pointerStyleProvider: (param0: [UIKit.UIButton, UIKit.UIPointerEffect, UIKit.UIPointerShape])=> UIKit.UIPointerStyle
    /**
     * Creates a new button with the specified configuration and registers the primary action event.
     * @paramLabel type
     * @paramLabel primaryAction
     */
    constructor(type: UIKit.UIButton.ButtonType, primaryAction: UIKit.UIAction);
    /**
     * Creates a new button with the specified configuration and registers the primary action event.
     * @paramLabel configuration
     * @paramLabel primaryAction
     */
    constructor(configuration: UIKit.UIButton.Configuration, primaryAction: UIKit.UIAction);
    /**
     * The configuration for the button’s appearance.
     */
    configuration: UIKit.UIButton.Configuration
}