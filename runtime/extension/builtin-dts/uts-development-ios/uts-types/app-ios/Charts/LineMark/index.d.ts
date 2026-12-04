import * as Charts from 'Charts';

export class LineMark{
    /**
     * @paramLabel x
     * @paramLabel y
     */
    constructor<X, Y>(x: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>);
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel series
     */
    constructor<X, Y, S>(x: Charts.PlottableValue<X>, y: Charts.PlottableValue<Y>, series: Charts.PlottableValue<S>);
}