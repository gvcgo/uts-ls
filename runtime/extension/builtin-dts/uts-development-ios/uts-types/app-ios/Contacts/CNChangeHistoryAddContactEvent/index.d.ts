import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

export class CNChangeHistoryAddContactEvent extends Contacts.CNChangeHistoryEvent{
    contact: Contacts.CNContact
    containerIdentifier: Swift.String
    constructor();
}