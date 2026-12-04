export * from "./Iterator"

import * as ShazamKit from 'ShazamKit';

export namespace SHSession{
    /**
     * An asynchronous sequence that emits updates from a session object query.
     */
    export class Results{
        /**
         * Creates an asynchronous iterate that produces results from an asynchronous sequence.
         */
        makeAsyncIterator(): ShazamKit.SHSession.Results.Iterator;
    }
}