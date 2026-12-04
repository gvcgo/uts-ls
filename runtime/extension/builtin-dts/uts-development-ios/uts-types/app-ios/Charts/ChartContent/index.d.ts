import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as Charts from 'Charts';
import * as Self from 'Self';

export interface ChartContent<Self.Body>{
    body: Self.Body
    /**
     * @paramLabel position
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel content
     */
    annotation<ChartContent, C>(position: Charts.AnnotationPosition, alignment: SwiftUI.Alignment, spacing: CoreGraphics.CGFloat, content: (param0: void)=> C): some;
    /**
     * @paramLabel position
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel content
     */
    annotation<ChartContent, C>(position: Charts.AnnotationPosition, alignment: SwiftUI.Alignment, spacing: CoreGraphics.CGFloat, content: (param0: (Charts.AnnotationContext))=> C): some;
    /**
     * @paramLabel content
     */
    mask<ChartContent, C>(content: (param0: void)=> C): some;
    /**
     * @paramLabel _
     */
    accessibilityLabel<ChartContent>(param1: SwiftUI.Text): some;
    /**
     * @paramLabel _
     */
    accessibilityLabel<ChartContent>(param1: SwiftUI.LocalizedStringKey): some;
    /**
     * @paramLabel _
     */
    accessibilityLabel<ChartContent, S>(param1: S): some;
    /**
     * @paramLabel _
     */
    accessibilityValue<ChartContent>(param1: SwiftUI.Text): some;
    /**
     * @paramLabel _
     */
    accessibilityValue<ChartContent>(param1: SwiftUI.LocalizedStringKey): some;
    /**
     * @paramLabel _
     */
    accessibilityValue<ChartContent, S>(param1: S): some;
    /**
     * @paramLabel _
     */
    accessibilityIdentifier<ChartContent>(param1: Swift.String): some;
    /**
     * @paramLabel _
     */
    accessibilityHidden<ChartContent>(param1: Swift.Bool): some;
    /**
     * @paramLabel _
     */
    foregroundStyle<ChartContent, S>(param1: S): some;
    /**
     * @paramLabel by
     */
    foregroundStyle<ChartContent, D>(by: Charts.PlottableValue<D>): some;
    /**
     * @paramLabel _
     */
    alignsMarkStylesWithPlotArea<ChartContent>(param1: Swift.Bool): some;
    /**
     * @paramLabel by
     * @paramLabel axis
     * @paramLabel span
     */
    position<ChartContent, P>(by: Charts.PlottableValue<P>, axis: SwiftUI.Axis, span: Charts.MarkDimension): some;
    /**
     * @paramLabel _
     */
    opacity<ChartContent>(param1: Swift.Double): some;
    /**
     * @paramLabel _
     * @paramLabel style
     */
    clipShape<ChartContent>(param1: some, style: SwiftUI.FillStyle): some;
    /**
     * @paramLabel _
     */
    lineStyle<ChartContent>(param1: SwiftUI.StrokeStyle): some;
    /**
     * @paramLabel by
     */
    lineStyle<ChartContent, D>(by: Charts.PlottableValue<D>): some;
    /**
     * @paramLabel _
     */
    symbol<ChartContent, S>(param1: S): some;
    /**
     * @paramLabel by
     */
    symbol<ChartContent, D>(by: Charts.PlottableValue<D>): some;
    /**
     * @paramLabel symbol
     */
    symbol<ChartContent, V>(symbol: (param0: void)=> V): some;
    /**
     * @paramLabel _
     */
    symbolSize<ChartContent>(param1: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     */
    symbolSize<ChartContent>(param1: CoreFoundation.CGSize): some;
    /**
     * @paramLabel by
     */
    symbolSize<ChartContent, D>(by: Charts.PlottableValue<D>): some;
    /**
     * @paramLabel x
     * @paramLabel y
     */
    offset<ChartContent>(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     */
    offset<ChartContent>(param1: CoreFoundation.CGSize): some;
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    offset<ChartContent>(x: CoreGraphics.CGFloat, yStart: CoreGraphics.CGFloat, yEnd: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     */
    offset<ChartContent>(xStart: CoreGraphics.CGFloat, xEnd: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    offset<ChartContent>(xStart: CoreGraphics.CGFloat, xEnd: CoreGraphics.CGFloat, yStart: CoreGraphics.CGFloat, yEnd: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     * @paramLabel style
     */
    cornerRadius<ChartContent>(param1: CoreGraphics.CGFloat, style: SwiftUI.RoundedCornerStyle): some;
    /**
     * @paramLabel _
     */
    interpolationMethod<ChartContent>(param1: Charts.InterpolationMethod): some;
}