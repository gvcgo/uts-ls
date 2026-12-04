import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that represents the elements an app requests from identity documents.
 */
export class PKIdentityElement extends ObjectiveC.NSObject{
    /**
     * An element that represents the user’s given name.
     */
    static givenName: PassKit.PKIdentityElement
    /**
     * An element that represents the user’s family name.
     */
    static familyName: PassKit.PKIdentityElement
    /**
     * An element that represents the user’s photo.
     */
    static portrait: PassKit.PKIdentityElement
    /**
     * An element that represents the user’s home address.
     */
    static address: PassKit.PKIdentityElement
    /**
     * An element that represents the user’s issuing authority.
     */
    static issuingAuthority: PassKit.PKIdentityElement
    /**
     * An element that represents the issue date of the document.
     */
    static documentIssueDate: PassKit.PKIdentityElement
    /**
     * An element that represents the expiration date of the document.
     */
    static documentExpirationDate: PassKit.PKIdentityElement
    /**
     * An element that represents the document’s number, as the issuing authority defines.
     */
    static documentNumber: PassKit.PKIdentityElement
    /**
     * An element that represents the user’s driving privileges.
     */
    static drivingPrivileges: PassKit.PKIdentityElement
    /**
     * An element that represents the user’s age, in years.
     */
    static age: PassKit.PKIdentityElement
    /**
     * An element that represents the user’s date of birth.
     */
    static dateOfBirth: PassKit.PKIdentityElement
    /**
     * Returns an element that represents the user’s age is at least the age you specify.
     * @paramLabel atLeast
     */
    static age(atLeast: Swift.Int): PKIdentityElement;
}