import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export interface Shape<Shape> extends View, Animatable{
    /**
     * @paramLabel in
     */
    path<Shape>(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * @paramLabel _
     */
    sizeThatFits<Shape>(param1: SwiftUI.ProposedViewSize): CoreFoundation.CGSize;
    /**
     * @paramLabel from
     * @paramLabel to
     */
    trim<Shape>(from: CoreGraphics.CGFloat, to: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     */
    offset<Shape>(param1: CoreFoundation.CGSize): SwiftUI.OffsetShape<Shape>;
    /**
     * @paramLabel _
     */
    offset<Shape>(param1: CoreFoundation.CGPoint): SwiftUI.OffsetShape<Shape>;
    /**
     * @paramLabel x
     * @paramLabel y
     */
    offset<Shape>(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): SwiftUI.OffsetShape<Shape>;
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel anchor
     */
    scale<Shape>(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, anchor: SwiftUI.UnitPoint): SwiftUI.ScaledShape<Shape>;
    /**
     * @paramLabel _
     * @paramLabel anchor
     */
    scale<Shape>(param1: CoreGraphics.CGFloat, anchor: SwiftUI.UnitPoint): SwiftUI.ScaledShape<Shape>;
    /**
     * @paramLabel _
     * @paramLabel anchor
     */
    rotation<Shape>(param1: SwiftUI.Angle, anchor: SwiftUI.UnitPoint): SwiftUI.RotatedShape<Shape>;
    /**
     * @paramLabel _
     */
    transform<Shape>(param1: CoreFoundation.CGAffineTransform): SwiftUI.TransformedShape<Shape>;
    /**
     * @paramLabel _
     */
    size<Shape>(param1: CoreFoundation.CGSize): some;
    /**
     * @paramLabel width
     * @paramLabel height
     */
    size<Shape>(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     */
    sizeThatFits<Shape>(param1: SwiftUI.ProposedViewSize): CoreFoundation.CGSize;
    /**
     * @paramLabel _
     * @paramLabel style
     */
    fill<Shape, S>(param1: S, style: SwiftUI.FillStyle): some;
    /**
     * @paramLabel style
     */
    fill<Shape>(style: SwiftUI.FillStyle): some;
    /**
     * @paramLabel _
     * @paramLabel style
     */
    stroke<Shape, S>(param1: S, style: SwiftUI.StrokeStyle): some;
    /**
     * @paramLabel _
     * @paramLabel lineWidth
     */
    stroke<Shape, S>(param1: S, lineWidth: CoreGraphics.CGFloat): some;
    body: SwiftUI._ShapeView<Shape, SwiftUI.ForegroundStyle>
    /**
     * @paramLabel style
     */
    stroke<Shape>(style: SwiftUI.StrokeStyle): some;
    /**
     * @paramLabel lineWidth
     */
    stroke<Shape>(lineWidth: CoreGraphics.CGFloat): some;
}

export namespace Shape{
    export var role: SwiftUI.ShapeRole
    export var role: SwiftUI.ShapeRole
}