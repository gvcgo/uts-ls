import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * An immutable object that stores information about a single contact, such as the contact's first name, phone numbers, and addresses. 
 */
export class CNContact extends ObjectiveC.NSObject{
    /**
     * A value that uniquely identifies a contact on the device.
     */
    identifier: Swift.String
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
     * A string for the previous family name of the contact.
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
     * A string for the phonetic family name of the contact.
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
     * The thumbnail version of the contact’s profile picture.
     */
    thumbnailImageData: Foundation.Data
    /**
     * A Boolean indicating whether a contact has a profile picture.
     */
    imageDataAvailable: Swift.Bool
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
     * An array of labeled relations for the contact.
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
    /**
     * Determines whether the contact property value for the specified key is fetched.
     * @paramLabel _
     */
    isKeyAvailable(param1: Swift.String): Swift.Bool;
    /**
     * Determines whether all contact property values for the specified keys are fetched.
     * @paramLabel _
     */
    areKeysAvailable(param1: Contacts.CNKeyDescriptor[]): Swift.Bool;
    /**
     * Returns a string containing the localized contact property name.
     * @paramLabel forKey
     */
    static localizedString(forKey: Swift.String): Swift.String;
    /**
     * Returns a comparator to sort contacts with the specified order.
     * @paramLabel forNameSortOrder
     */
    static comparator(forNameSortOrder: Contacts.CNContactSortOrder): (param0: [any, any])=> Foundation.ComparisonResult;
    /**
     * Fetches all the keys required for the contact sort comparator.
     */
    static descriptorForAllComparatorKeys(): Contacts.CNKeyDescriptor;
    /**
     * Returns a Boolean indicating whether the current contact is a unified contact and includes a contact with the specified identifier. 
     * @paramLabel withIdentifier
     */
    isUnifiedWithContact(withIdentifier: Swift.String): Swift.Bool;
    constructor();
    /**
     * Returns a predicate to find the contacts matching the specified name.
     * @paramLabel matchingName
     */
    static predicateForContacts(matchingName: Swift.String): Foundation.NSPredicate;
    /**
     * Returns a predicate to find the contacts matching the specified name.
     * @paramLabel matchingEmailAddress
     */
    static predicateForContacts(matchingEmailAddress: Swift.String): Foundation.NSPredicate;
    /**
     * Returns a predicate to find the contacts matching the specified name.
     * @paramLabel matching
     */
    static predicateForContacts(matching: Contacts.CNPhoneNumber): Foundation.NSPredicate;
    /**
     * Returns a predicate to find the contacts matching the specified name.
     * @paramLabel withIdentifiers
     */
    static predicateForContacts(withIdentifiers: Swift.String[]): Foundation.NSPredicate;
    /**
     * Returns a predicate to find the contacts that are members in the specified group.
     * @paramLabel withIdentifier
     */
    static predicateForContactsInGroup(withIdentifier: Swift.String): Foundation.NSPredicate;
    /**
     * Returns a predicate to find the contacts in the specified container.
     * @paramLabel withIdentifier
     */
    static predicateForContactsInContainer(withIdentifier: Swift.String): Foundation.NSPredicate;
}