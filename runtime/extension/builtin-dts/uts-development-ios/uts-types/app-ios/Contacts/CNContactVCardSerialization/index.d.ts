import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Contacts from 'Contacts';

/**
 * An object you use to convert to and from a vCard representation of the user's contacts.
 */
export class CNContactVCardSerialization extends ObjectiveC.NSObject{
    /**
     * Use to fetch all contact keys required to create vCard data from a contact.
     */
    static descriptorForRequiredKeys(): Contacts.CNKeyDescriptor;
    /**
     * Returns the vCard representation of the specified contacts.
     * @paramLabel with
     */
    static data(_with: Contacts.CNContact[]): Foundation.Data;
    /**
     * Returns the contacts from the vCard data.
     * @paramLabel with
     */
    static contacts(_with: Foundation.Data): Contacts.CNContact[];
    constructor();
}