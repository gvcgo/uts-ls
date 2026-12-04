export * from "./Cache"

import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class GridLayout{
    alignment: SwiftUI.Alignment
    horizontalSpacing: CoreGraphics.CGFloat
    verticalSpacing: CoreGraphics.CGFloat
    /**
     * @paramLabel alignment
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     */
    constructor(alignment: SwiftUI.Alignment, horizontalSpacing: CoreGraphics.CGFloat, verticalSpacing: CoreGraphics.CGFloat);
    /**
     * @paramLabel subviews
     */
    makeCache(subviews: SwiftUI.LayoutSubviews): SwiftUI.GridLayout.Cache;
    /**
     * @paramLabel _
     * @paramLabel subviews
     */
    updateCache(param1: SwiftUI.GridLayout.Cache, subviews: SwiftUI.LayoutSubviews): void;
    /**
     * @paramLabel subviews
     * @paramLabel cache
     */
    spacing(subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.GridLayout.Cache): SwiftUI.ViewSpacing;
    /**
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    sizeThatFits(proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.GridLayout.Cache): CoreFoundation.CGSize;
    /**
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    placeSubviews(_in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.GridLayout.Cache): void;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment(of: SwiftUI.HorizontalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.GridLayout.Cache): CoreGraphics.CGFloat;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment(of: SwiftUI.VerticalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: SwiftUI.GridLayout.Cache): CoreGraphics.CGFloat;
}