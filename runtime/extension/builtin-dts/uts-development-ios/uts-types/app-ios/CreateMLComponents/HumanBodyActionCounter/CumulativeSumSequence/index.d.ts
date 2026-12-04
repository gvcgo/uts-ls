export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace HumanBodyActionCounter{
    export class CumulativeSumSequence{
        count: Swift.Int
        makeAsyncIterator(): CreateMLComponents.HumanBodyActionCounter.CumulativeSumSequence.Iterator;
    }
}