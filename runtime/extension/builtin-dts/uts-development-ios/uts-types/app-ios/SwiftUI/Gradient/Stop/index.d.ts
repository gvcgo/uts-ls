import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export namespace Gradient{
    /**
     * One color stop in the gradient.
     */
    export class Stop{
        /**
         * The color for the stop.
         */
        color: SwiftUI.Color
        /**
         * The parametric location of the stop.
         */
        location: CoreGraphics.CGFloat
        /**
         * Creates a color stop with a color and location.
         * @paramLabel color
         * @paramLabel location
         */
        constructor(color: SwiftUI.Color, location: CoreGraphics.CGFloat);
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}