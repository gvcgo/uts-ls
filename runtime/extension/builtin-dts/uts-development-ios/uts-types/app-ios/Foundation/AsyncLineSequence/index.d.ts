export * from "./AsyncIterator"

import * as _Concurrency from '_Concurrency';
import * as Foundation from 'Foundation';

export class AsyncLineSequence<Base>{
    makeAsyncIterator<Base>(): Foundation.AsyncLineSequence;
}