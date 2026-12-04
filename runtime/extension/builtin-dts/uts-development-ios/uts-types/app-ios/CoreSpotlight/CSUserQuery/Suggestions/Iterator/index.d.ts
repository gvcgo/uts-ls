import * as CoreSpotlight from 'CoreSpotlight';

export namespace CSUserQuery{
    export namespace Suggestions{
        export class Iterator{
            next(): CoreSpotlight.CSUserQuery.Suggestion;
        }
    }
}