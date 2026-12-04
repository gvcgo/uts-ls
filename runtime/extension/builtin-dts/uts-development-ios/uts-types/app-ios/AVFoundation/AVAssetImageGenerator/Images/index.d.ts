export * from "./Element"

import * as AVFoundation from 'AVFoundation';

export namespace AVAssetImageGenerator{
    /**
     * An asynchronous sequence of images created by an image generator.
     */
    export class Images{
        /**
         * Creates an asynchronous iterator that produces elements of this type.
         */
        makeAsyncIterator(): AVFoundation.AVAssetImageGenerator.Images;
        /**
         * Returns the next element in the sequence.
         */
        next(): AVFoundation.AVAssetImageGenerator.Images.Element;
    }
}