import * as Swift from 'Swift';
import * as Charts from 'Charts';

export class NumberBins<Value>{
    thresholds: Value[]
    /**
     * @paramLabel thresholds
     */
    constructor<Value>(thresholds: Value[]);
    /**
     * @paramLabel size
     * @paramLabel range
     */
    constructor<Value>(size: Value, range: Swift.ClosedRange<Value>);
    /**
     * @paramLabel size
     * @paramLabel range
     */
    constructor<Value>(size: Value, range: Swift.ClosedRange<Value>);
    /**
     * @paramLabel range
     * @paramLabel count
     */
    constructor<Value>(range: Swift.ClosedRange<Value>, count: Swift.Int);
    /**
     * @paramLabel range
     * @paramLabel count
     */
    constructor<Value>(range: Swift.ClosedRange<Value>, count: Swift.Int);
    /**
     * @paramLabel range
     * @paramLabel desiredCount
     * @paramLabel minimumStride
     */
    constructor<Value>(range: Swift.ClosedRange<Value>, desiredCount: Swift.Int, minimumStride: Value);
    /**
     * @paramLabel range
     * @paramLabel desiredCount
     * @paramLabel minimumStride
     */
    constructor<Value>(range: Swift.ClosedRange<Value>, desiredCount: Swift.Int, minimumStride: Value);
    /**
     * @paramLabel data
     * @paramLabel desiredCount
     * @paramLabel minimumStride
     */
    constructor<Value>(data: Value[], desiredCount: Swift.Int, minimumStride: Value);
    /**
     * @paramLabel data
     * @paramLabel desiredCount
     * @paramLabel minimumStride
     */
    constructor<Value>(data: Value[], desiredCount: Swift.Int, minimumStride: Value);
    /**
     * @paramLabel for
     */
    index<Value>(_for: Value): Swift.Int;
    /**
     * @paramLabel after
     */
    index<Value>(after: Swift.Int): Swift.Int;
    startIndex: Swift.Int
    endIndex: Swift.Int
}