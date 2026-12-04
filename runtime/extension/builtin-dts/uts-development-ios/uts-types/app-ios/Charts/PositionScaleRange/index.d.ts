import * as CoreGraphics from 'CoreGraphics';
import * as Charts from 'Charts';

export interface PositionScaleRange<PositionScaleRange> extends ScaleRange{
    /**
     * @paramLabel padding
     */
    /**
     * @paramLabel startPadding
     * @paramLabel endPadding
     */
}

export namespace PositionScaleRange{
    export var plotDimension: Charts.PlotDimensionScaleRange
    export function plotDimension<PositionScaleRange = Charts.PlotDimensionScaleRange>(padding: CoreGraphics.CGFloat): Charts.PlotDimensionScaleRange;
    export function plotDimension<PositionScaleRange = Charts.PlotDimensionScaleRange>(startPadding: CoreGraphics.CGFloat, endPadding: CoreGraphics.CGFloat): Charts.PlotDimensionScaleRange;
}