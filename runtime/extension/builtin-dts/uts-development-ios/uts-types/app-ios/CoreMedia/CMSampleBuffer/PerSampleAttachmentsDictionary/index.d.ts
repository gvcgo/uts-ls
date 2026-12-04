export * from "./Iterator"
export * from "./Key"

import * as CoreMedia from 'CoreMedia';

export namespace CMSampleBuffer{
    /**
     * A structure that defines keys to identify per-sample attachments.
     */
    export class PerSampleAttachmentsDictionary{
        makeIterator(): CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Iterator;
    }
}