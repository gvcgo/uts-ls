import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A variant of a symbol.
 */
export class SymbolVariants{
    /**
     * No variant for a symbol.
     */
    static none: SwiftUI.SymbolVariants
    /**
     * A version of the variant that’s encapsulated in a circle.
     */
    static circle: SwiftUI.SymbolVariants
    /**
     * A version of the variant that’s encapsulated in a square.
     */
    static square: SwiftUI.SymbolVariants
    /**
     * A version of the variant that’s encapsulated in a rectangle.
     */
    static rectangle: SwiftUI.SymbolVariants
    /**
     * A version of the variant that’s encapsulated in a circle.
     */
    circle: SwiftUI.SymbolVariants
    /**
     * A version of the variant that’s encapsulated in a square.
     */
    square: SwiftUI.SymbolVariants
    /**
     * A version of the variant that’s encapsulated in a rectangle.
     */
    rectangle: SwiftUI.SymbolVariants
    /**
     * A filled version of the variant.
     */
    static fill: SwiftUI.SymbolVariants
    /**
     * A filled version of the variant.
     */
    fill: SwiftUI.SymbolVariants
    /**
     * A slashed version of the variant.
     */
    static slash: SwiftUI.SymbolVariants
    /**
     * A slashed version of the variant.
     */
    slash: SwiftUI.SymbolVariants
    /**
     * Returns a Boolean value that indicates whether the current variant
 
contains the specified variant.
     * @paramLabel _
     */
    contains(param1: SwiftUI.SymbolVariants): Swift.Bool;
    /**
     * Hashes the essential components of the symbol variant by passing them into the given
 
hash function.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hashed value of the symbol variant.
     */
    hashValue: Swift.Int
}