import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';
import * as Charts from 'Charts';

export class AxisMarks<Content>{
    /**
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel content
     */
    constructor<Content>(preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Charts.AxisMarkValues, content: (param0: (Charts.AxisValue))=> Content);
    /**
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel content
     */
    constructor<Content, Value>(preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Value[], content: (param0: (Charts.AxisValue))=> Content);
    /**
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel content
     */
    constructor<Content>(preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Charts.AxisMarkValues, content: (param0: void)=> Content);
    /**
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel content
     */
    constructor<Content, Value>(preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Value[], content: (param0: void)=> Content);
    /**
     * @paramLabel format
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel stroke
     */
    constructor<Content = Swift.Never, Format, Format.FormatInput>(format: Format, preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Charts.AxisMarkValues, stroke: SwiftUI.StrokeStyle);
    /**
     * @paramLabel format
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel stroke
     */
    constructor<Content = Swift.Never, Value = Format.FormatInput, Format>(format: Format, preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Value[], stroke: SwiftUI.StrokeStyle);
    /**
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel stroke
     */
    constructor<Content = Swift.Never>(preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Charts.AxisMarkValues, stroke: SwiftUI.StrokeStyle);
    /**
     * @paramLabel preset
     * @paramLabel position
     * @paramLabel values
     * @paramLabel stroke
     */
    constructor<Content = Swift.Never, Value>(preset: Charts.AxisMarkPreset, position: Charts.AxisMarkPosition, values: Value[], stroke: SwiftUI.StrokeStyle);
}