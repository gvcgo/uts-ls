import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export namespace Font{
    export class Width{
        value: CoreGraphics.CGFloat
        static compressed: SwiftUI.Font.Width
        static condensed: SwiftUI.Font.Width
        static standard: SwiftUI.Font.Width
        static expanded: SwiftUI.Font.Width
        /**
         * @paramLabel _
         */
        constructor(param1: CoreGraphics.CGFloat);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}