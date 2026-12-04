import * as Charts from 'Charts';

export class AreaMark{
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel stacking
     */
    constructor<X, Y>(x: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>, stacking: Charts.MarkStackingMethod);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     */
    constructor<X, Y>(xStart: Charts.PlottableValue<X>, xEnd: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>);
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     */
    constructor<X, Y>(x: Charts.PlottableValue<X>, yStart: Charts.PlottableValue<Y>, yEnd: Charts.PlottableValue<Y>);
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel series
     * @paramLabel stacking
     */
    constructor<X, Y, S>(x: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>, series: Charts.PlottableValue<S>, stacking: Charts.MarkStackingMethod);
    /**
     * @paramLabel xStart
     * @paramLabel xEnd
     * @paramLabel y
     * @paramLabel series
     */
    constructor<X, Y, S>(xStart: Charts.PlottableValue<X>, xEnd: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>, series: Charts.PlottableValue<S>);
    /**
     * @paramLabel x
     * @paramLabel yStart
     * @paramLabel yEnd
     * @paramLabel series
     */
    constructor<X, Y, S>(x: Charts.PlottableValue<X>, yStart: Charts.PlottableValue<Y>, yEnd: Charts.PlottableValue<Y>, series: Charts.PlottableValue<S>);
}