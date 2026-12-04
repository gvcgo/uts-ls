export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace VideoReader{
    export class AsyncFrames{
        count: Swift.Int
        url: Foundation.URL
        timescale: Swift.Int32
        nominalFrameRate: Swift.Float
        frameSize: CoreFoundation.CGSize
        videoDuration: CoreMedia.CMTime
        makeAsyncIterator(): CreateMLComponents.VideoReader.AsyncFrames.Iterator;
    }
}