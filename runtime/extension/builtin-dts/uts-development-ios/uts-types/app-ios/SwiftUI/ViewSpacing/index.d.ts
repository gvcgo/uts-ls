import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class ViewSpacing{
    static zero: SwiftUI.ViewSpacing
    constructor();
    /**
     * @paramLabel _
     * @paramLabel edges
     */
    formUnion(param1: SwiftUI.ViewSpacing, edges: SwiftUI.Edge.Set): void;
    /**
     * @paramLabel _
     * @paramLabel edges
     */
    union(param1: SwiftUI.ViewSpacing, edges: SwiftUI.Edge.Set): SwiftUI.ViewSpacing;
    /**
     * @paramLabel to
     * @paramLabel along
     */
    distance(to: SwiftUI.ViewSpacing, along: SwiftUI.Axis): CoreGraphics.CGFloat;
}