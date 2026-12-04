import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Self from 'Self';
import * as SwiftUI from 'SwiftUI';

export interface Layout<Layout> extends Animatable{
    /**
     * @paramLabel subviews
     */
    makeCache<Layout>(subviews: SwiftUI.LayoutSubviews): Self.Cache;
    /**
     * @paramLabel _
     * @paramLabel subviews
     */
    updateCache<Layout>(param1: Self.Cache, subviews: SwiftUI.LayoutSubviews): void;
    /**
     * @paramLabel subviews
     * @paramLabel cache
     */
    spacing<Layout>(subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): SwiftUI.ViewSpacing;
    /**
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    sizeThatFits<Layout>(proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): CoreFoundation.CGSize;
    /**
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    placeSubviews<Layout>(_in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): void;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment<Layout>(of: SwiftUI.HorizontalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): CoreGraphics.CGFloat;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment<Layout>(of: SwiftUI.VerticalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): CoreGraphics.CGFloat;
    /**
     * @paramLabel _
     * @paramLabel subviews
     */
    updateCache<Layout>(param1: Self.Cache, subviews: SwiftUI.LayoutSubviews): void;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment<Layout>(of: SwiftUI.HorizontalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): CoreGraphics.CGFloat;
    /**
     * @paramLabel of
     * @paramLabel in
     * @paramLabel proposal
     * @paramLabel subviews
     * @paramLabel cache
     */
    explicitAlignment<Layout>(of: SwiftUI.VerticalAlignment, _in: CoreFoundation.CGRect, proposal: SwiftUI.ProposedViewSize, subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): CoreGraphics.CGFloat;
    /**
     * @paramLabel subviews
     * @paramLabel cache
     */
    spacing<Layout>(subviews: SwiftUI.LayoutSubviews, cache: Self.Cache): SwiftUI.ViewSpacing;
    /**
     * @paramLabel subviews
     */
    makeCache<Layout>(subviews: SwiftUI.LayoutSubviews): Self.Cache;
    /**
     * @paramLabel _
     */
    callAsFunction<Layout, V>(param1: (param0: void)=> V): some;
}

export namespace Layout{
    export var layoutProperties: SwiftUI.LayoutProperties
    export var layoutProperties: SwiftUI.LayoutProperties
}