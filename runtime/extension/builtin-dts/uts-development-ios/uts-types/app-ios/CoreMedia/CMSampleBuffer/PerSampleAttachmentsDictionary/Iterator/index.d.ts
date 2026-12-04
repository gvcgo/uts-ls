import * as CoreMedia from 'CoreMedia';

export namespace CMSampleBuffer{
    export namespace PerSampleAttachmentsDictionary{
        export class Iterator{
            next(): [CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key, any];
        }
    }
}