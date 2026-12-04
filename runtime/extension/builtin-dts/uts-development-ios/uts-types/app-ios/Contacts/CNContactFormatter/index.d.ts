import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * An object that you use to format contact information before displaying it to the user. 
 */
export class CNContactFormatter extends Foundation.Formatter{
    /**
     * Returns the required key descriptor for the specified formatting style of the contact.
     * @paramLabel for
     */
    static descriptorForRequiredKeys(_for: Contacts.CNContactFormatterStyle): Contacts.CNKeyDescriptor;
    static descriptorForRequiredKeysForNameOrder: Contacts.CNKeyDescriptor
    static descriptorForRequiredKeysForDelimiter: Contacts.CNKeyDescriptor
    /**
     * Returns the contact name, formatted with the specified formatter.
     * @paramLabel from
     * @paramLabel style
     */
    static string(from: Contacts.CNContact, style: Contacts.CNContactFormatterStyle): Swift.String;
    /**
     * Formats the contact name as an attributed string.
     * @paramLabel from
     * @paramLabel style
     * @paramLabel defaultAttributes
     */
    static attributedString(from: Contacts.CNContact, style: Contacts.CNContactFormatterStyle, defaultAttributes: ): Foundation.NSAttributedString;
    /**
     * Returns the display name order.
     * @paramLabel for
     */
    static nameOrder(_for: Contacts.CNContact): Contacts.CNContactDisplayNameOrder;
    /**
     * Returns the delimiter to use between name components.
     * @paramLabel for
     */
    static delimiter(_for: Contacts.CNContact): Swift.String;
    /**
     * The formatting style for the contact name.
     */
    style: Contacts.CNContactFormatterStyle
    /**
     * Returns the contact name, formatted with the specified formatter.
     * @paramLabel from
     */
    string(from: Contacts.CNContact): Swift.String;
    /**
     * Formats the contact name as an attributed string.
     * @paramLabel from
     * @paramLabel defaultAttributes
     */
    attributedString(from: Contacts.CNContact, defaultAttributes: ): Foundation.NSAttributedString;
    constructor();
}