import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * Defines the behavior for the child elements of the new parent element.
 */
export class AccessibilityChildBehavior{
    /**
     * Hashes the essential components of the accessibility child behavior by passing them into the given
 
hash function.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hashed value of the accessibility child behavior.
     */
    hashValue: Swift.Int
    /**
     * Any child accessibility elements become hidden.
     */
    static ignore: SwiftUI.AccessibilityChildBehavior
    /**
     * Any child accessibility elements become children of the new
 
accessibility element.
     */
    static contain: SwiftUI.AccessibilityChildBehavior
    /**
     * Any child accessibility element’s properties are merged
 
into the new accessibility element.
     */
    static combine: SwiftUI.AccessibilityChildBehavior
}