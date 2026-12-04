import * as MusicKit from 'MusicKit';

export namespace MusicSubscription{
    export namespace Updates{
        /**
         * An iterator for the asynchronous sequence to use for observing
 
updates to the current state of the user’s subscription
 
to Apple Music.
         */
        export class Iterator{
            /**
             * Asynchronously advances to the next element and returns it, or ends the
 
sequence if there is no next element.
             */
            next(): MusicKit.MusicSubscription;
        }
    }
}