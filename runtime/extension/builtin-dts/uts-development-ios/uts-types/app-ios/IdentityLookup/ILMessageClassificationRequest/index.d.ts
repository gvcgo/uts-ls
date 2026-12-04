import * as ObjectiveC from 'ObjectiveC';
import * as IdentityLookup from 'IdentityLookup';

export class ILMessageClassificationRequest extends IdentityLookup.ILClassificationRequest{
    messageCommunications: IdentityLookup.ILMessageCommunication[]
}