import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * A mutable object that stores information about a single contact, such as the contact's first name, phone numbers, and addresses. 
 */
export class CNMutableContact extends Contacts.CNContact{
    /**
     * An enum identifying the contact type.
     */
    contactType: Contacts.CNContactType
    /**
     * The name prefix of the contact.
     */
    namePrefix: Swift.String
    /**
     * The given name of the contact.
     */
    givenName: Swift.String
    /**
     * The middle name of the contact.
     */
    middleName: Swift.String
    /**
     * The family name of the contact.
     */
    familyName: Swift.String
    /**
     * The previous family name of the contact.
     */
    previousFamilyName: Swift.String
    /**
     * The name suffix of the contact.
     */
    nameSuffix: Swift.String
    /**
     * The nickname of the contact.
     */
    nickname: Swift.String
    /**
     * The name of the organization associated with the contact.
     */
    organizationName: Swift.String
    /**
     * The name of the department associated with the contact.
     */
    departmentName: Swift.String
    /**
     * The contact’s job title.
     */
    jobTitle: Swift.String
    /**
     * The phonetic given name of the contact.
     */
    phoneticGivenName: Swift.String
    /**
     * The phonetic middle name of the contact.
     */
    phoneticMiddleName: Swift.String
    /**
     * The phonetic family name of the contact.
     */
    phoneticFamilyName: Swift.String
    /**
     * The phonetic name of the organization associated with the contact.
     */
    phoneticOrganizationName: Swift.String
    /**
     * A string containing notes for the contact.
     */
    note: Swift.String
    /**
     * The profile picture of a contact.
     */
    imageData: Foundation.Data
    /**
     * An array of labeled phone numbers for a contact.
     */
    phoneNumbers: Contacts.CNLabeledValue<Contacts.CNPhoneNumber>[]
    /**
     * An array of labeled email addresses for the contact.
     */
    emailAddresses: Contacts.CNLabeledValue<Foundation.NSString>[]
    /**
     * An array of labeled postal addresses for a contact.
     */
    postalAddresses: Contacts.CNLabeledValue<Contacts.CNPostalAddress>[]
    /**
     * An array of labeled URL addresses for a contact.
     */
    urlAddresses: Contacts.CNLabeledValue<Foundation.NSString>[]
    /**
     * An array of labeled contact relations for the contact.
     */
    contactRelations: Contacts.CNLabeledValue<Contacts.CNContactRelation>[]
    /**
     * An array of labeled social profiles for a contact.
     */
    socialProfiles: Contacts.CNLabeledValue<Contacts.CNSocialProfile>[]
    /**
     * An array of labeled IM addresses for the contact.
     */
    instantMessageAddresses: Contacts.CNLabeledValue<Contacts.CNInstantMessageAddress>[]
    /**
     * A date component for the Gregorian birthday of the contact.
     */
    birthday: Foundation.DateComponents
    /**
     * A date component for the non-Gregorian birthday of the contact.
     */
    nonGregorianBirthday: Foundation.DateComponents
    /**
     * An array containing labeled Gregorian dates.
     */
    dates: Contacts.CNLabeledValue<Foundation.NSDateComponents>[]
    constructor();
}