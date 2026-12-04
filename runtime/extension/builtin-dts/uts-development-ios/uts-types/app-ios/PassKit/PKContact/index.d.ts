import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';
import * as Foundation from 'Foundation';

/**
 * An object that encapsulates contact information needed for billing and shipping. 
 */
export class PKContact extends ObjectiveC.NSObject{
    /**
     * The contact’s first and last name, or 
 if the contact’s name is not needed for the transaction.
     */
    name: Foundation.PersonNameComponents
    /**
     * The contact’s full postal address.
     */
    postalAddress: Contacts.CNPostalAddress
    /**
     * The contact’s telephone number, or 
 if the contact’s phone number is not needed for the transaction.
     */
    phoneNumber: Contacts.CNPhoneNumber
    /**
     * The contact’s email address, or 
 if the contact’s email is not needed for the transaction.
     */
    emailAddress: Swift.String
    /**
     * The contact’s sublocality, or 
 if the sublocality is not needed for the transaction.
     */
    supplementarySubLocality: Swift.String
    constructor();
}