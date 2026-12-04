import * as CoreGraphics from 'CoreGraphics';
import * as Charts from 'Charts';

export class RuleMark{
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     */
    constructor<Y>(xStart: CoreGraphics.CGFloat, xEnd: CoreGraphics.CGFloat, y: Charts.PlottableValue<Y>);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     */
    constructor<X, Y>(xStart: Charts.PlottableValue<X>, xEnd: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     */
    constructor<X>(xStart: Charts.PlottableValue<X>, xEnd: Charts.PlottableValue<X>, y: CoreGraphics.CGFloat);
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor<X>(x: Charts.PlottableValue<X>, yStart: CoreGraphics.CGFloat, yEnd: CoreGraphics.CGFloat);
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor<X, Y>(x: Charts.PlottableValue<X>, yStart: Charts.PlottableValue<Y>, yEnd: Charts.PlottableValue<Y>);
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor<Y>(x: CoreGraphics.CGFloat, yStart: Charts.PlottableValue<Y>, yEnd: Charts.PlottableValue<Y>);
}