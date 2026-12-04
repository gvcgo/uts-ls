export * from "./Iterator"

import * as CoreMedia from 'CoreMedia';

export namespace CMBufferQueue{
    export class Buffers{
        makeIterator(): CoreMedia.CMBufferQueue.Buffers.Iterator;
    }
}