export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace AudioReader{
    export class AsyncBuffers{
        url: Foundation.URL
        count: Swift.Int
        makeAsyncIterator(): CreateMLComponents.AudioReader.AsyncBuffers.Iterator;
    }
}