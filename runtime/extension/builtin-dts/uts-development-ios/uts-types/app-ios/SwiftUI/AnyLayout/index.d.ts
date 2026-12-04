export * from "./Cache"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export class AnyLayout{
    /**
     * @paramLabel _
     */
    constructor<L>(param1: L);
    /**
     * @paramLabel subviews
     */
    makeCache(subviews: SwiftUI.LayoutSubviews): SwiftUI.AnyLayout.Cache;
    /**
     * @paramLabel _
     * @paramLabel subviews
     */
    updateCache(param1: SwiftUI.AnyLayout.Cache, subviews: SwiftUI.LayoutSubviews): void;
    /**
     * @paramLabel subviews
     * @paramLabel cache
     */
    spacing(subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.AnyLayout.Cache): SwiftUI.ViewSpacing;
    /**
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    sizeThatFits(proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.AnyLayout.Cache): CoreFoundation.CGSize;
    /**
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    placeSubviews(_in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.AnyLayout.Cache): void;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment(of: SwiftUI.HorizontalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.AnyLayout.Cache): CoreGraphics.CGFloat;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment(of: SwiftUI.VerticalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.AnyLayout.Cache): CoreGraphics.CGFloat;
    animatableData: SwiftUI._AnyAnimatableData
}