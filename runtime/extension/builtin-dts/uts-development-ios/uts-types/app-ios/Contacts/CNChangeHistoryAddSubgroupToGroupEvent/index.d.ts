import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';

export class CNChangeHistoryAddSubgroupToGroupEvent extends Contacts.CNChangeHistoryEvent{
    subgroup: Contacts.CNGroup
    group: Contacts.CNGroup
    constructor();
}