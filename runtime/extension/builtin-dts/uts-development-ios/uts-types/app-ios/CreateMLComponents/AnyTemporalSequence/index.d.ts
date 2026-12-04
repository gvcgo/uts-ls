import * as _Concurrency from '_Concurrency';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class AnyTemporalSequence<Feature>{
    count: Swift.Int
    /**
     * @paramLabel _
     */
    constructor<Feature = S.Feature, S>(param1: S);
    /**
     * @paramLabel _
     * @paramLabel count
     */
    constructor<Feature, S>(param1: S, count: Swift.Int);
    makeAsyncIterator<Feature>(): CreateMLComponents.AnyTemporalIterator<CreateMLComponents.TemporalFeature>;
}