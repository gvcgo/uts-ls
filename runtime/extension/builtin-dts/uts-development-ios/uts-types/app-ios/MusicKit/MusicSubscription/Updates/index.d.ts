export * from "./Iterator"

import * as MusicKit from 'MusicKit';

export namespace MusicSubscription{
    /**
     * An asynchronous sequence to use for observing updates to
 
the current state of the user’s subscription to Apple Music.
     */
    export class Updates{
        /**
         * Creates the asynchronous iterator that produces elements of this
 
asynchronous sequence.
         */
        makeAsyncIterator(): MusicKit.MusicSubscription.Updates.Iterator;
    }
}