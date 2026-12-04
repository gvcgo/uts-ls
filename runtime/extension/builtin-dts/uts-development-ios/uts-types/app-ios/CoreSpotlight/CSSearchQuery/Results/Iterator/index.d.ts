import * as CoreSpotlight from 'CoreSpotlight';

export namespace CSSearchQuery{
    export namespace Results{
        export class Iterator{
            next(): CoreSpotlight.CSSearchQuery.Results.Item;
        }
    }
}