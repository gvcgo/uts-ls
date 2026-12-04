import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A set of accessibility traits that describe how an element behaves.
 */
export class AccessibilityTraits{
    /**
     * The accessibility element is a button.
     */
    static isButton: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element is a header that divides content into
 
sections, like the title of a navigation bar.
     */
    static isHeader: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element is currently selected.
     */
    static isSelected: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element is a link.
     */
    static isLink: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element is a search field.
     */
    static isSearchField: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element is an image.
     */
    static isImage: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element plays its own sound when activated.
     */
    static playsSound: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element behaves as a keyboard key.
     */
    static isKeyboardKey: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element is a static text that cannot be
 
modified by the user.
     */
    static isStaticText: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element provides summary information when the
 
application starts.
     */
    static isSummaryElement: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element frequently updates its label or value.
     */
    static updatesFrequently: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element starts a media session when it is activated.
     */
    static startsMediaSession: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element allows direct touch interaction for
 
VoiceOver users.
     */
    static allowsDirectInteraction: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element causes an automatic page turn when VoiceOver
 
finishes reading the text within it.
     */
    static causesPageTurn: SwiftUI.AccessibilityTraits
    /**
     * The accessibility element is modal.
     */
    static isModal: SwiftUI.AccessibilityTraits
    /**
     * Creates a set containing the elements of the given array literal.
     */
    constructor();
    /**
     * Returns a new set with the elements of both this and the given set.
     * @paramLabel _
     */
    union(param1: SwiftUI.AccessibilityTraits): SwiftUI.AccessibilityTraits;
    /**
     * Adds the elements of the given set to the set.
     * @paramLabel _
     */
    formUnion(param1: SwiftUI.AccessibilityTraits): void;
    /**
     * Returns a new set with the elements that are common to both this set and
 
the given set.
     * @paramLabel _
     */
    intersection(param1: SwiftUI.AccessibilityTraits): SwiftUI.AccessibilityTraits;
    /**
     * Removes the elements of this set that aren’t also in the given set.
     * @paramLabel _
     */
    formIntersection(param1: SwiftUI.AccessibilityTraits): void;
    /**
     * Returns a new set with the elements that are either in this set or in the
 
given set, but not in both.
     * @paramLabel _
     */
    symmetricDifference(param1: SwiftUI.AccessibilityTraits): SwiftUI.AccessibilityTraits;
    /**
     * Removes the elements of the set that are also in the given set and adds
 
the members of the given set that are not already in the set.
     * @paramLabel _
     */
    formSymmetricDifference(param1: SwiftUI.AccessibilityTraits): void;
    /**
     * Returns a Boolean value that indicates whether the given element exists
 
in the set.
     * @paramLabel _
     */
    contains(param1: SwiftUI.AccessibilityTraits): Swift.Bool;
    /**
     * Inserts the given element in the set if it is not already present.
     * @paramLabel _
     */
    insert(param1: SwiftUI.AccessibilityTraits): [Swift.Bool, SwiftUI.AccessibilityTraits];
    /**
     * Removes the given element and any elements subsumed by the given element.
     * @paramLabel _
     */
    remove(param1: SwiftUI.AccessibilityTraits): SwiftUI.AccessibilityTraits;
    /**
     * Inserts the given element into the set unconditionally.
     * @paramLabel with
     */
    update(_with: SwiftUI.AccessibilityTraits): SwiftUI.AccessibilityTraits;
}