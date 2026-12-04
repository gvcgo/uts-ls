export * from "./AsyncIterator"

import * as Foundation from 'Foundation';

export namespace URL{
    /**
     * An asynchronous sequence of bytes loaded from the URL.
     */
    export class AsyncBytes{
        makeAsyncIterator(): Foundation.URL.AsyncBytes.AsyncIterator;
    }
}