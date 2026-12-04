import * as ObjectiveC from 'ObjectiveC';
import * as IdentityLookup from 'IdentityLookup';

export class ILMessageFilterQueryResponse extends ObjectiveC.NSObject{
    action: IdentityLookup.ILMessageFilterAction
    subAction: IdentityLookup.ILMessageFilterSubAction
    constructor();
}