export * from "./Iterator"

import * as Combine from 'Combine';

/**
 * A publisher that exposes its elements as a throwing asynchronous sequence.
 */
export class AsyncThrowingPublisher<P>{
    /**
     * Creates a publisher that exposes elements received from an upstream publisher as a throwing asynchronous sequence.
     * @paramLabel _
     */
    constructor<P>(param1: P);
    /**
     * Creates the asynchronous iterator that produces elements of this asynchronous sequence.
     */
    makeAsyncIterator<P>(): Combine.AsyncThrowingPublisher;
}