export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace Downsampler{
    export class DownStreamSequence<Input>{
        count: Swift.Int
        makeAsyncIterator<Input>(): CreateMLComponents.Downsampler;
    }
}