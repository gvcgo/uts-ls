import * as CoreGraphics from 'CoreGraphics';
import * as Charts from 'Charts';

export class PointMark{
    /**
     * @paramLabel x
     * @paramLabel y
     */
    constructor<X, Y>(x: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>);
    /**
     * @paramLabel x
     * @paramLabel y
     */
    constructor<X>(x: Charts.PlottableValue<X>, y: CoreGraphics.CGFloat);
    /**
     * @paramLabel x
     * @paramLabel y
     */
    constructor<Y>(x: CoreGraphics.CGFloat, y: Charts.PlottableValue<Y>);
}