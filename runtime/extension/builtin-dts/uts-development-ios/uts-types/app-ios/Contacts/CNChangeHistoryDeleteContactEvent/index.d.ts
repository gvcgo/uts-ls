import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

export class CNChangeHistoryDeleteContactEvent extends Contacts.CNChangeHistoryEvent{
    contactIdentifier: Swift.String
    constructor();
}