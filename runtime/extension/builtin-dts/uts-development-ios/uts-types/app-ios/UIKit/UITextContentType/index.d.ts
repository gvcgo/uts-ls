import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that identify the semantic meaning for a text-entry area.
 */
export class UITextContentType{
    /**
     * Creates a text content type with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A property that defines the content in a text input area as a name.
     */
    static name: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a prefix or title, such as 
.
     */
    static namePrefix: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a first name.
     */
    static givenName: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a middle name.
     */
    static middleName: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a family name, or last name.
     */
    static familyName: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a suffix, such as 
.
     */
    static nameSuffix: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a nickname.
     */
    static nickname: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a job title.
     */
    static jobTitle: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as an organization name.
     */
    static organizationName: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a location, such as a point of interest, an address, or another identifier for a location.
     */
    static location: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a street address that fully identifies a location.
     */
    static fullStreetAddress: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as the first line of a street address.
     */
    static streetAddressLine1: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as the second line of a street address.
     */
    static streetAddressLine2: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a city name.
     */
    static addressCity: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a state name.
     */
    static addressState: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a city name with a state name.
     */
    static addressCityAndState: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a sublocality.
     */
    static sublocality: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a country or region name.
     */
    static countryName: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a postal code.
     */
    static postalCode: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a telephone number.
     */
    static telephoneNumber: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as an email address.
     */
    static emailAddress: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a URL.
     */
    static URL: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a credit card number.
     */
    static creditCardNumber: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as an account or login name.
     */
    static username: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a password.
     */
    static password: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a new password.
     */
    static newPassword: UIKit.UITextContentType
    /**
     * A property that defines the content in a text-input area as a one-time code.
     */
    static oneTimeCode: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a parcel tracking number.
     */
    static shipmentTrackingNumber: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as an airline flight number.
     */
    static flightNumber: UIKit.UITextContentType
    /**
     * A property that defines the content in a text input area as a date, time, or duration.
     */
    static dateTime: UIKit.UITextContentType
}