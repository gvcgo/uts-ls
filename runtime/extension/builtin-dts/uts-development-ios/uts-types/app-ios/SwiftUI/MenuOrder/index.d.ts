import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * The order in which a menu presents its content.
 */
export class MenuOrder{
    /**
     * The ordering of the menu chosen by the system for the current context.
     */
    static automatic: SwiftUI.MenuOrder
    /**
     * Keep the first items closest to user’s interaction point.
     */
    static priority: SwiftUI.MenuOrder
    /**
     * Order items from top to bottom.
     */
    static fixed: SwiftUI.MenuOrder
    /**
     * Hashes the essential components of the menu order by passing them into the given
 
hash function.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hashed value of the menu order.
     */
    hashValue: Swift.Int
}