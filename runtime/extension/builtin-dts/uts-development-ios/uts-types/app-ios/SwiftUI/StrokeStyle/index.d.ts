import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

/**
 * The characteristics of a stroke that traces a path.
 */
export class StrokeStyle{
    /**
     * The width of the stroked path.
     */
    lineWidth: CoreGraphics.CGFloat
    /**
     * The endpoint style of a line.
     */
    lineCap: CoreGraphics.CGLineCap
    /**
     * The join type of a line.
     */
    lineJoin: CoreGraphics.CGLineJoin
    /**
     * A threshold used to determine whether to use a bevel instead of a
 
miter at a join.
     */
    miterLimit: CoreGraphics.CGFloat
    /**
     * The lengths of painted and unpainted segments used to make a dashed line.
     */
    dash: CoreGraphics.CGFloat[]
    /**
     * How far into the dash pattern the line starts.
     */
    dashPhase: CoreGraphics.CGFloat
    /**
     * Creates a new stroke style from the given components.
     * @paramLabel lineWidth
     * @paramLabel lineCap
     * @paramLabel lineJoin
     * @paramLabel miterLimit
     * @paramLabel dash
     * @paramLabel dashPhase
     */
    constructor(lineWidth: CoreGraphics.CGFloat, lineCap: CoreGraphics.CGLineCap, lineJoin: CoreGraphics.CGLineJoin, miterLimit: CoreGraphics.CGFloat, dash: CoreGraphics.CGFloat[], dashPhase: CoreGraphics.CGFloat);
    /**
     * The data to animate.
     */
    animatableData: SwiftUI.AnimatablePair<CoreGraphics.CGFloat, SwiftUI.AnimatablePair>
}