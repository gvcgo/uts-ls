import * as CoreGraphics from 'CoreGraphics';
import * as Charts from 'Charts';

export class RectangleMark{
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel width
     * @paramLabel height
     */
    constructor<X, Y>(x: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>, width: Charts.MarkDimension, height: Charts.MarkDimension);
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     * @paramLabel width
     */
    constructor<X>(x: Charts.PlottableValue<X>, yStart: CoreGraphics.CGFloat, yEnd: CoreGraphics.CGFloat, width: Charts.MarkDimension);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     * @paramLabel height
     */
    constructor<Y>(xStart: CoreGraphics.CGFloat, xEnd: CoreGraphics.CGFloat, y: Charts.PlottableValue<Y>, height: Charts.MarkDimension);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     * @paramLabel height
     */
    constructor<X, Y>(xStart: Charts.PlottableValue<X>, xEnd: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>, height: Charts.MarkDimension);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor<X>(xStart: Charts.PlottableValue<X>, xEnd: Charts.PlottableValue<X>, yStart: CoreGraphics.CGFloat, yEnd: CoreGraphics.CGFloat);
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     * @paramLabel width
     */
    constructor<X, Y>(x: Charts.PlottableValue<X>, yStart: Charts.PlottableValue<Y>, yEnd: Charts.PlottableValue<Y>, width: Charts.MarkDimension);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor<Y>(xStart: CoreGraphics.CGFloat, xEnd: CoreGraphics.CGFloat, yStart: Charts.PlottableValue<Y>, yEnd: Charts.PlottableValue<Y>);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor<X, Y>(xStart: Charts.PlottableValue<X>, xEnd: Charts.PlottableValue<X>, yStart: Charts.PlottableValue<Y>, yEnd: Charts.PlottableValue<Y>);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor(xStart: CoreGraphics.CGFloat, xEnd: CoreGraphics.CGFloat, yStart: CoreGraphics.CGFloat, yEnd: CoreGraphics.CGFloat);
}