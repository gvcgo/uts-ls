import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Charts from 'Charts';

export class AxisMarkValues{
    static automatic: Charts.AxisMarkValues
    /**
     * @paramLabel desiredCount
     * @paramLabel roundLowerBound
     * @paramLabel roundUpperBound
     */
    static automatic(desiredCount: Swift.Int, roundLowerBound: Swift.Bool, roundUpperBound: Swift.Bool): Charts.AxisMarkValues;
    /**
     * @paramLabel minimumStride
     * @paramLabel desiredCount
     * @paramLabel roundLowerBound
     * @paramLabel roundUpperBound
     */
    static automatic<P>(minimumStride: P, desiredCount: Swift.Int, roundLowerBound: Swift.Bool, roundUpperBound: Swift.Bool): Charts.AxisMarkValues;
    /**
     * @paramLabel by
     * @paramLabel count
     * @paramLabel roundLowerBound
     * @paramLabel roundUpperBound
     * @paramLabel calendar
     */
    static stride(by: Foundation.Calendar.Component, count: Swift.Int, roundLowerBound: Swift.Bool, roundUpperBound: Swift.Bool, calendar: Foundation.Calendar): Charts.AxisMarkValues;
    /**
     * @paramLabel by
     * @paramLabel roundLowerBound
     * @paramLabel roundUpperBound
     */
    static stride<P>(by: P, roundLowerBound: Swift.Bool, roundUpperBound: Swift.Bool): Charts.AxisMarkValues;
    description: Swift.String
}