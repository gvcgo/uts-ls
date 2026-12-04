export * from "./Iterator"

import * as CoreSpotlight from 'CoreSpotlight';

export namespace CSUserQuery{
    export class Suggestions{
        makeAsyncIterator(): CoreSpotlight.CSUserQuery.Suggestions.Iterator;
    }
}