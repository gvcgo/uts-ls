import * as Combine from 'Combine';
import * as P from 'P';

export namespace AsyncThrowingPublisher{
    /**
     * The iterator that produces elements of the asynchronous publisher sequence.
     */
    export class Iterator<P>{
        /**
         * Produces the next element in the prefix sequence.
         */
        next<P>(): P.Output;
    }
}