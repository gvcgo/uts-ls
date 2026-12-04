import * as Swift from 'Swift';

export class ChartBinRange<Bound>{
    lowerBound: Bound
    upperBound: Bound
    /**
     * @paramLabel _
     */
    contains<Bound>(param1: Bound): Swift.Bool;
    /**
     * @paramLabel to
     */
    relative<Bound = C.Index, C>(to: C): Swift.Range<Bound>;
}