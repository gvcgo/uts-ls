export * from "./Iterator"

import * as CoreMedia from 'CoreMedia';

export namespace CMSampleBuffer{
    /**
     * A structure that holds all samples in a sample buffer.
     */
    export class SingleSampleBuffers{
        makeIterator(): CoreMedia.CMSampleBuffer.SingleSampleBuffers.Iterator;
    }
}