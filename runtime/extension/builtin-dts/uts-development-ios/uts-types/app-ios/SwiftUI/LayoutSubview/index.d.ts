import * as SwiftUI from 'SwiftUI';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

export class LayoutSubview{
    priority: Swift.Double
    /**
     * @paramLabel _
     */
    sizeThatFits(param1: SwiftUI.ProposedViewSize): CoreFoundation.CGSize;
    /**
     * @paramLabel in
     */
    dimensions(_in: SwiftUI.ProposedViewSize): SwiftUI.ViewDimensions;
    spacing: SwiftUI.ViewSpacing
    /**
     * @paramLabel at
     * @paramLabel anchor
     * @paramLabel proposal
     */
    place(at: CoreFoundation.CGPoint, anchor: SwiftUI.UnitPoint, proposal: SwiftUI.ProposedViewSize): void;
}