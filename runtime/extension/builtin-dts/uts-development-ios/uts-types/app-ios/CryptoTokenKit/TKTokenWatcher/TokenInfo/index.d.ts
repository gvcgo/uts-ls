import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

export namespace TKTokenWatcher{
    export class TokenInfo extends ObjectiveC.NSObject{
        tokenID: Swift.String
        slotName: Swift.String
        driverName: Swift.String
    }
}