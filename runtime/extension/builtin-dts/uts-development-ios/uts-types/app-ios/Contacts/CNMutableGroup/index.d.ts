import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * A mutable object that represents a group of contacts. 
 */
export class CNMutableGroup extends Contacts.CNGroup{
    /**
     * The name of the group.
     */
    name: Swift.String
    constructor();
}