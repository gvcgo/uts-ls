import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export namespace Gradient{
    /**
     * A method of interpolating between the colors in a gradient.
     */
    export class ColorSpace{
        /**
         * Interpolates gradient colors in the output color space.
         */
        static device: SwiftUI.Gradient.ColorSpace
        /**
         * Interpolates gradient colors in a perceptual color space.
         */
        static perceptual: SwiftUI.Gradient.ColorSpace
        /**
         * Hashes the essential components of the color space by passing them into the given
 
hash function.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hashed value of the color space.
         */
        hashValue: Swift.Int
    }
}