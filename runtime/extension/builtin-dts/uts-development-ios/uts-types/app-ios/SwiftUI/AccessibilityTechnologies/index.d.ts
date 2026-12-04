import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * Accessibility technologies available to the system.
 */
export class AccessibilityTechnologies{
    /**
     * The value that represents the VoiceOver screen reader, allowing use
 
of the system without seeing the screen visually.
     */
    static voiceOver: SwiftUI.AccessibilityTechnologies
    /**
     * The value that represents a Switch Control, allowing the use of the
 
entire system using controller buttons, a breath-controlled switch or similar hardware.
     */
    static switchControl: SwiftUI.AccessibilityTechnologies
    /**
     * Creates a set containing the elements of the given array literal.
     */
    constructor();
    /**
     * Returns a new set with the elements of both this and the given set.
     * @paramLabel _
     */
    union(param1: SwiftUI.AccessibilityTechnologies): SwiftUI.AccessibilityTechnologies;
    /**
     * Adds the elements of the given set to the set.
     * @paramLabel _
     */
    formUnion(param1: SwiftUI.AccessibilityTechnologies): void;
    /**
     * Returns a new set with the elements that are common to both this set and
 
the given set.
     * @paramLabel _
     */
    intersection(param1: SwiftUI.AccessibilityTechnologies): SwiftUI.AccessibilityTechnologies;
    /**
     * Removes the elements of this set that aren’t also in the given set.
     * @paramLabel _
     */
    formIntersection(param1: SwiftUI.AccessibilityTechnologies): void;
    /**
     * Returns a new set with the elements that are either in this set or in the
 
given set, but not in both.
     * @paramLabel _
     */
    symmetricDifference(param1: SwiftUI.AccessibilityTechnologies): SwiftUI.AccessibilityTechnologies;
    /**
     * Removes the elements of the set that are also in the given set and adds
 
the members of the given set that are not already in the set.
     * @paramLabel _
     */
    formSymmetricDifference(param1: SwiftUI.AccessibilityTechnologies): void;
    /**
     * Returns a Boolean value that indicates whether the given element exists
 
in the set.
     * @paramLabel _
     */
    contains(param1: SwiftUI.AccessibilityTechnologies): Swift.Bool;
    /**
     * Inserts the given element in the set if it is not already present.
     * @paramLabel _
     */
    insert(param1: SwiftUI.AccessibilityTechnologies): [Swift.Bool, SwiftUI.AccessibilityTechnologies];
    /**
     * Removes the given element and any elements subsumed by the given element.
     * @paramLabel _
     */
    remove(param1: SwiftUI.AccessibilityTechnologies): SwiftUI.AccessibilityTechnologies;
    /**
     * Inserts the given element into the set unconditionally.
     * @paramLabel with
     */
    update(_with: SwiftUI.AccessibilityTechnologies): SwiftUI.AccessibilityTechnologies;
}