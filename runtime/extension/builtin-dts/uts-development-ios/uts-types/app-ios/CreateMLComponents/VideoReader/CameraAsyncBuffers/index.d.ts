export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace VideoReader{
    export class CameraAsyncBuffers{
        count: Swift.Int
        makeAsyncIterator(): CreateMLComponents.VideoReader.CameraAsyncBuffers.Iterator;
    }
}