export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace AudioReader{
    export class MicrophoneAsyncBuffers{
        count: Swift.Int
        makeAsyncIterator(): CreateMLComponents.AudioReader.MicrophoneAsyncBuffers.Iterator;
    }
}