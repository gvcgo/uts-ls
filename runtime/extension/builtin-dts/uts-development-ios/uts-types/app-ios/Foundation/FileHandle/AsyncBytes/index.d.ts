export * from "./Iterator"

import * as Foundation from 'Foundation';

export namespace FileHandle{
    /**
     * An asynchronous sequence of bytes.
     */
    export class AsyncBytes{
        /**
         * Creates the asynchronous iterator that produces elements of this asynchronous sequence.
         */
        makeAsyncIterator(): Foundation.FileHandle.AsyncBytes.Iterator;
    }
}