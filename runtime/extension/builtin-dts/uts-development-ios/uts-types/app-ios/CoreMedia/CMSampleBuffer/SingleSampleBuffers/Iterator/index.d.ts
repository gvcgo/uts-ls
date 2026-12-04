import * as CoreMedia from 'CoreMedia';

export namespace CMSampleBuffer{
    export namespace SingleSampleBuffers{
        export class Iterator{
            next(): CoreMedia.CMSampleBuffer;
        }
    }
}