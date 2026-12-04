import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * A mutable representation of the postal address for a contact.
 */
export class CNMutablePostalAddress extends Contacts.CNPostalAddress{
    /**
     * The street name of the address.
     */
    street: Swift.String
    /**
     * Additional information associated with the location, typically defined at the city or town level, in a postal address.
     */
    subLocality: Swift.String
    /**
     * The city name of the address.
     */
    city: Swift.String
    /**
     * The subadministrative area (such as a county or other region) in a postal address.
     */
    subAdministrativeArea: Swift.String
    /**
     * The state name of the address.
     */
    state: Swift.String
    /**
     * The postal code of the address.
     */
    postalCode: Swift.String
    /**
     * The country or region name of the address.
     */
    country: Swift.String
    /**
     * The ISO country code, using the ISO 3166-1 alpha-2 standard.
     */
    isoCountryCode: Swift.String
    constructor();
}