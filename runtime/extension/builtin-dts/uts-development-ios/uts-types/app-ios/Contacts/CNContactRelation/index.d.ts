import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * An immutable object that represents the relationship between one contact to another.
 */
export class CNContactRelation extends ObjectiveC.NSObject{
    /**
     * Creates an object with the name of the related contact.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * The name of the related contact.
     */
    name: Swift.String
    /**
     * Creates an object with the name of the related contact.
     */
    constructor();
}