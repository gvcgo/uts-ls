import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * An object that defines the default options to use when displaying contacts.
 */
export class CNContactsUserDefaults extends ObjectiveC.NSObject{
    /**
     * The singleton contacts user defaults object.
     */
    static shared(): CNContactsUserDefaults;
    /**
     * Default sorting order by name.
     */
    sortOrder: Contacts.CNContactSortOrder
    /**
     * An ISO country code.
     */
    countryCode: Swift.String
    constructor();
}