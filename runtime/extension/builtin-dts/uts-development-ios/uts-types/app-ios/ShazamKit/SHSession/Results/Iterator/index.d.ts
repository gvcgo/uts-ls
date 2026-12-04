import * as ShazamKit from 'ShazamKit';

export namespace SHSession{
    export namespace Results{
        /**
         * An interator for accessing session results.
         */
        export class Iterator{
            /**
             * Asynchronously waits for the next element and returns it.
             */
            next(): ShazamKit.SHSession.Result;
        }
    }
}