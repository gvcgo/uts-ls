export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace SlidingWindowTransformer{
    export class WindowSequence<Input>{
        count: Swift.Int
        makeAsyncIterator<Input>(): CreateMLComponents.SlidingWindowTransformer;
    }
}