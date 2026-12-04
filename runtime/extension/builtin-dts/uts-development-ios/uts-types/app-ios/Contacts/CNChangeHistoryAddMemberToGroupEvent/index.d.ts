import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';

export class CNChangeHistoryAddMemberToGroupEvent extends Contacts.CNChangeHistoryEvent{
    member: Contacts.CNContact
    group: Contacts.CNGroup
    constructor();
}