export * from "./Iterator"
export * from "./Item"

import * as CoreSpotlight from 'CoreSpotlight';

export namespace CSSearchQuery{
    export class Results{
        makeAsyncIterator(): CoreSpotlight.CSSearchQuery.Results.Iterator;
    }
}