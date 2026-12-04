import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

export class CNChangeHistoryAddGroupEvent extends Contacts.CNChangeHistoryEvent{
    group: Contacts.CNGroup
    containerIdentifier: Swift.String
    constructor();
}