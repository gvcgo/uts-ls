import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class VerticalAlignment{
    /**
     * @paramLabel _
     */
    constructor(param1: SwiftUI.AlignmentID.Type);
    /**
     * @paramLabel _
     */
    combineExplicit<S>(param1: S): CoreGraphics.CGFloat;
    static top: SwiftUI.VerticalAlignment
    static center: SwiftUI.VerticalAlignment
    static bottom: SwiftUI.VerticalAlignment
    static firstTextBaseline: SwiftUI.VerticalAlignment
    static lastTextBaseline: SwiftUI.VerticalAlignment
}