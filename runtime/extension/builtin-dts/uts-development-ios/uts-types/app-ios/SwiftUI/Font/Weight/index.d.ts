import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export namespace Font{
    /**
     * A weight to use for fonts.
     */
    export class Weight{
        static ultraLight: SwiftUI.Font.Weight
        static thin: SwiftUI.Font.Weight
        static light: SwiftUI.Font.Weight
        static regular: SwiftUI.Font.Weight
        static medium: SwiftUI.Font.Weight
        static semibold: SwiftUI.Font.Weight
        static bold: SwiftUI.Font.Weight
        static heavy: SwiftUI.Font.Weight
        static black: SwiftUI.Font.Weight
        /**
         * Hashes the essential components of the font weight by passing them into the given
 
hash function.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hashed value of the font weight.
         */
        hashValue: Swift.Int
    }
}