import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that describe how an accessibility element behaves.
 */
export class UIAccessibilityTraits{
    /**
     * Creates a new accessibility traits structure using an unsigned integer.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt64);
    rawValue: Swift.UInt64
    /**
     * The accessibility element has no traits.
     */
    static none: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element behaves like a button.
     */
    static button: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element behaves like a link.
     */
    static link: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element is a header that divides content into sections, such as the title of a navigation bar.
     */
    static header: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element behaves like a search field.
     */
    static searchField: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element behaves like an image.
     */
    static image: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element is currently in a selected state.
     */
    static selected: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element plays its own sound when the user activates it.
     */
    static playsSound: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element behaves like a keyboard key.
     */
    static keyboardKey: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element behaves like static text that can't change.
     */
    static staticText: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element provides summary information when the app starts.
     */
    static summaryElement: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element isn't in an enabled state and doesn't respond to user interaction.
     */
    static notEnabled: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element frequently updates its label or value.
     */
    static updatesFrequently: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element starts a media session when the user activates it.
     */
    static startsMediaSession: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element allows continuous adjustment through a range of values.
     */
    static adjustable: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element allows direct touch interaction for VoiceOver users.
     */
    static allowsDirectInteraction: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element causes an automatic page turn when VoiceOver finishes reading the text within it.
     */
    static causesPageTurn: UIKit.UIAccessibilityTraits
    /**
     * The accessibility element behaves like a tab bar.
     */
    static tabBar: UIKit.UIAccessibilityTraits
}