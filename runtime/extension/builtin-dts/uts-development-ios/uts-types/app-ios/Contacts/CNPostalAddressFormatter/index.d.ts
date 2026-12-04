import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * An object that you use to format a contact's postal addresses. 
 */
export class CNPostalAddressFormatter extends Foundation.Formatter{
    /**
     * Returns a postal address as a string and formatted for the specified style.
     * @paramLabel from
     * @paramLabel style
     */
    static string(from: Contacts.CNPostalAddress, style: Contacts.CNPostalAddressFormatterStyle): Swift.String;
    /**
     * Returns a postal address as an attributed string and formatted for the specified style.
     * @paramLabel from
     * @paramLabel style
     * @paramLabel withDefaultAttributes
     */
    static attributedString(from: Contacts.CNPostalAddress, style: Contacts.CNPostalAddressFormatterStyle, withDefaultAttributes: ): Foundation.NSAttributedString;
    /**
     * The style to apply when formatting strings.
     */
    style: Contacts.CNPostalAddressFormatterStyle
    /**
     * Returns a postal address as a string and formatted for the specified style.
     * @paramLabel from
     */
    string(from: Contacts.CNPostalAddress): Swift.String;
    /**
     * Returns a postal address as an attributed string and formatted for the specified style.
     * @paramLabel from
     * @paramLabel withDefaultAttributes
     */
    attributedString(from: Contacts.CNPostalAddress, withDefaultAttributes: ): Foundation.NSAttributedString;
    constructor();
}