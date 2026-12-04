import * as Swift from 'Swift';
import * as Charts from 'Charts';
import * as Foundation from 'Foundation';

export class DateBins{
    thresholds: Foundation.Date[]
    /**
     * @paramLabel thresholds
     */
    constructor(thresholds: Foundation.Date[]);
    /**
     * @paramLabel timeInterval
     * @paramLabel range
     */
    constructor(timeInterval: Swift.Double, range: Swift.ClosedRange<Foundation.Date>);
    /**
     * @paramLabel unit
     * @paramLabel by
     * @paramLabel range
     * @paramLabel calendar
     */
    constructor(unit: Foundation.Calendar.Component, by: Swift.Int, range: Swift.ClosedRange<Foundation.Date>, calendar: Foundation.Calendar);
    /**
     * @paramLabel range
     * @paramLabel desiredCount
     * @paramLabel calendar
     */
    constructor(range: Swift.ClosedRange<Foundation.Date>, desiredCount: Swift.Int, calendar: Foundation.Calendar);
    /**
     * @paramLabel data
     * @paramLabel desiredCount
     * @paramLabel calendar
     */
    constructor(data: Foundation.Date[], desiredCount: Swift.Int, calendar: Foundation.Calendar);
    /**
     * @paramLabel for
     */
    index(_for: Foundation.Date): Swift.Int;
    /**
     * @paramLabel after
     */
    index(after: Swift.Int): Swift.Int;
    startIndex: Swift.Int
    endIndex: Swift.Int
}