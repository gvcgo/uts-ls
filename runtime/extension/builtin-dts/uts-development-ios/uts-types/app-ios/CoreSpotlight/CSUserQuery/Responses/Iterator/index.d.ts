import * as CoreSpotlight from 'CoreSpotlight';

export namespace CSUserQuery{
    export namespace Responses{
        export class Iterator{
            next(): CoreSpotlight.CSUserQuery.Responses.Response;
        }
    }
}