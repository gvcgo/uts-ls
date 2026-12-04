import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * An immutable representation of the postal address for a contact.
 */
export class CNPostalAddress extends ObjectiveC.NSObject{
    /**
     * The street name in a postal address.
     */
    street: Swift.String
    /**
     * Additional information associated with the location, typically defined at the city or town level, in a postal address.
     */
    subLocality: Swift.String
    /**
     * The city name in a postal address.
     */
    city: Swift.String
    /**
     * The subadministrative area (such as a county or other region) in a postal address.
     */
    subAdministrativeArea: Swift.String
    /**
     * The state name in a postal address.
     */
    state: Swift.String
    /**
     * The postal code in a postal address.
     */
    postalCode: Swift.String
    /**
     * The country or region name in a postal address.
     */
    country: Swift.String
    /**
     * The ISO country code for the country or region in a postal address, using the ISO 3166-1 alpha-2 standard.
     */
    isoCountryCode: Swift.String
    /**
     * Returns the localized name for the property associated with the specified key.
     * @paramLabel forKey
     */
    static localizedString(forKey: Swift.String): Swift.String;
    constructor();
}