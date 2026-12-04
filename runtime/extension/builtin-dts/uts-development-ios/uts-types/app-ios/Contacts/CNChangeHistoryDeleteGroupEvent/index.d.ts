import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

export class CNChangeHistoryDeleteGroupEvent extends Contacts.CNChangeHistoryEvent{
    groupIdentifier: Swift.String
    constructor();
}