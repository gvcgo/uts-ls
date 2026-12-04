import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export class ProposedViewSize{
    width: CoreGraphics.CGFloat
    height: CoreGraphics.CGFloat
    static zero: SwiftUI.ProposedViewSize
    static unspecified: SwiftUI.ProposedViewSize
    static infinity: SwiftUI.ProposedViewSize
    /**
     * @paramLabel width
     * @paramLabel height
     */
    constructor(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat);
    /**
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CGSize);
    /**
     * @paramLabel by
     */
    replacingUnspecifiedDimensions(by: CoreFoundation.CGSize): CoreFoundation.CGSize;
}