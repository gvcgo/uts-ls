import * as Charts from 'Charts';

export class ChartContentBuilder{
    static buildBlock(): some;
    /**
     * @paramLabel first
     */
    static buildPartialBlock<T>(first: T): T;
    /**
     * @paramLabel accumulated
     * @paramLabel next
     */
    static buildPartialBlock(accumulated: some, next: some): some;
    /**
     * @paramLabel _
     */
    static buildIf<T>(param1: T): T;
    /**
     * @paramLabel first
     */
    static buildEither<T1, T2>(first: T1): Charts.BuilderConditional<T1, T2>;
    /**
     * @paramLabel second
     */
    static buildEither<T1, T2>(second: T2): Charts.BuilderConditional<T1, T2>;
    /**
     * @paramLabel _
     */
    static buildLimitedAvailability<Content>(param1: Content): some;
}