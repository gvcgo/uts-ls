export * from "./Iterator"
export * from "./Response"

import * as CoreSpotlight from 'CoreSpotlight';

export namespace CSUserQuery{
    export class Responses{
        makeAsyncIterator(): CoreSpotlight.CSUserQuery.Responses.Iterator;
    }
}