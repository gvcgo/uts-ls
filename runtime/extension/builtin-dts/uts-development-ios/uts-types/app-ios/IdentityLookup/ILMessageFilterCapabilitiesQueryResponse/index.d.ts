import * as ObjectiveC from 'ObjectiveC';
import * as IdentityLookup from 'IdentityLookup';

export class ILMessageFilterCapabilitiesQueryResponse extends ObjectiveC.NSObject{
    constructor();
    transactionalSubActions: IdentityLookup.ILMessageFilterSubAction[]
    promotionalSubActions: IdentityLookup.ILMessageFilterSubAction[]
}