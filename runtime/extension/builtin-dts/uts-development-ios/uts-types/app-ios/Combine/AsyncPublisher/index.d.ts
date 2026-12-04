export * from "./Iterator"

import * as Combine from 'Combine';

/**
 * A publisher that exposes its elements as an asynchronous sequence.
 */
export class AsyncPublisher<P>{
    /**
     * Creates a publisher that exposes elements received from an upstream publisher as an asynchronous sequence.
     * @paramLabel _
     */
    constructor<P>(param1: P);
    /**
     * Creates the asynchronous iterator that produces elements of this asynchronous sequence.
     */
    makeAsyncIterator<P>(): Combine.AsyncPublisher;
}