export * from "./Pattern"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as SwiftUI from 'SwiftUI';

export namespace Text{
    /**
     * Description of the style used to draw the line for 
 
and 
.
     */
    export class LineStyle{
        /**
         * Creates a line style.
         * @paramLabel pattern
         * @paramLabel color
         */
        constructor(pattern: SwiftUI.Text.LineStyle.Pattern, color: SwiftUI.Color);
        /**
         * Draw a single solid line.
         */
        static single: SwiftUI.Text.LineStyle
        /**
         * Creates a line style.
         * @paramLabel nsUnderlineStyle
         */
        constructor(nsUnderlineStyle: UIKit.NSUnderlineStyle);
        /**
         * Hashes the essential components of the line style by passing them into the given
 
hash function.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hashed value of the line style.
         */
        hashValue: Swift.Int
    }
}