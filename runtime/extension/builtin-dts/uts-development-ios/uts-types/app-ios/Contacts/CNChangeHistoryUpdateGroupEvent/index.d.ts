import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';

export class CNChangeHistoryUpdateGroupEvent extends Contacts.CNChangeHistoryEvent{
    group: Contacts.CNGroup
    constructor();
}