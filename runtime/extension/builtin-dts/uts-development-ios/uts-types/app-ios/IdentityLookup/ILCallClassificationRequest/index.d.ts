import * as ObjectiveC from 'ObjectiveC';
import * as IdentityLookup from 'IdentityLookup';

export class ILCallClassificationRequest extends IdentityLookup.ILClassificationRequest{
    callCommunications: IdentityLookup.ILCallCommunication[]
}