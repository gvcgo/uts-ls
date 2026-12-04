export * from "./AsyncIterator"

import * as _Concurrency from '_Concurrency';
import * as Foundation from 'Foundation';

export class AsyncCharacterSequence<Base>{
    makeAsyncIterator<Base>(): Foundation.AsyncCharacterSequence;
}