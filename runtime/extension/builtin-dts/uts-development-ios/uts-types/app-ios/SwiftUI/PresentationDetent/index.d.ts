export * from "./Context"

import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class PresentationDetent{
    static medium: SwiftUI.PresentationDetent
    static large: SwiftUI.PresentationDetent
    /**
     * @paramLabel _
     */
    static fraction(param1: CoreGraphics.CGFloat): SwiftUI.PresentationDetent;
    /**
     * @paramLabel _
     */
    static height(param1: CoreGraphics.CGFloat): SwiftUI.PresentationDetent;
    /**
     * @paramLabel _
     */
    static custom<D>(param1: D): SwiftUI.PresentationDetent;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}