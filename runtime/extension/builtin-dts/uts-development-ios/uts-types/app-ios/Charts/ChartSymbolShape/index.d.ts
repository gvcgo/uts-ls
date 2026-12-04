import * as SwiftUI from 'SwiftUI';
import * as Charts from 'Charts';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';

export interface ChartSymbolShape<ChartSymbolShape> extends Shape, View, Animatable{
    perceptualUnitRect: CoreFoundation.CGRect
    /**
     * @paramLabel lineWidth
     */
    strokeBorder<ChartSymbolShape>(lineWidth: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel style
     */
    strokeBorder<ChartSymbolShape>(style: SwiftUI.StrokeStyle): some;
}

export namespace ChartSymbolShape{
    export var circle: Charts.BasicChartSymbolShape
    export var square: Charts.BasicChartSymbolShape
    export var triangle: Charts.BasicChartSymbolShape
    export var diamond: Charts.BasicChartSymbolShape
    export var pentagon: Charts.BasicChartSymbolShape
    export var plus: Charts.BasicChartSymbolShape
    export var cross: Charts.BasicChartSymbolShape
    export var asterisk: Charts.BasicChartSymbolShape
}