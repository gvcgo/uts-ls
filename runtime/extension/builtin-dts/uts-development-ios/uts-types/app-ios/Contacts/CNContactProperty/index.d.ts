import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * An object that represents a property of a contact. 
 */
export class CNContactProperty extends ObjectiveC.NSObject{
    /**
     * The associated contact.
     */
    contact: Contacts.CNContact
    /**
     * The key of the contact property.
     */
    key: Swift.String
    /**
     * The value of the property.
     */
    value: any
    /**
     * The identifier of the labeled value in the array of labeled.
     */
    identifier: Swift.String
    /**
     * The label of the labeled value of the property array.
     */
    label: Swift.String
    constructor();
}