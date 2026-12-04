import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export class UnitPoint{
    x: CoreGraphics.CGFloat
    y: CoreGraphics.CGFloat
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     */
    constructor(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat);
    static zero: SwiftUI.UnitPoint
    static center: SwiftUI.UnitPoint
    static leading: SwiftUI.UnitPoint
    static trailing: SwiftUI.UnitPoint
    static top: SwiftUI.UnitPoint
    static bottom: SwiftUI.UnitPoint
    static topLeading: SwiftUI.UnitPoint
    static topTrailing: SwiftUI.UnitPoint
    static bottomLeading: SwiftUI.UnitPoint
    static bottomTrailing: SwiftUI.UnitPoint
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    animatableData: SwiftUI.AnimatablePair<CoreGraphics.CGFloat, CoreGraphics.CGFloat>
}