import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureSynchronizedDataCollection{
    /**
     * A struct representing an iterator across data collection elements.
     */
    export class Iterator{
        /**
         * Returns the next element in the collection.
         */
        next(): AVFoundation.AVCaptureSynchronizedData;
    }
}