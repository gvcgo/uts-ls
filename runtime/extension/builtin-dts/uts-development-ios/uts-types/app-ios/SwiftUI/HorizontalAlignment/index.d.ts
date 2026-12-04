import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class HorizontalAlignment{
    /**
     * @paramLabel _
     */
    constructor(param1: SwiftUI.AlignmentID.Type);
    /**
     * @paramLabel _
     */
    combineExplicit<S>(param1: S): CoreGraphics.CGFloat;
    static leading: SwiftUI.HorizontalAlignment
    static center: SwiftUI.HorizontalAlignment
    static trailing: SwiftUI.HorizontalAlignment
    static listRowSeparatorLeading: SwiftUI.HorizontalAlignment
    static listRowSeparatorTrailing: SwiftUI.HorizontalAlignment
}