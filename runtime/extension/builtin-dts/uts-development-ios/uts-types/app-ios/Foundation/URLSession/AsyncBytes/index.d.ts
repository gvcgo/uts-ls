export * from "./Iterator"

import * as Foundation from 'Foundation';

export namespace URLSession{
    /**
     * An asynchronous sequence of bytes.
     */
    export class AsyncBytes{
        /**
         * The URL session task that performs the data transfer.
         */
        task: Foundation.URLSessionDataTask
        makeAsyncIterator(): Foundation.URLSession.AsyncBytes.Iterator;
    }
}