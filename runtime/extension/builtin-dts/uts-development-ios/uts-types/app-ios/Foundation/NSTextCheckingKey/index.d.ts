import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class NSTextCheckingKey{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key that corresponds to the name component of the address.
     */
    static name: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the job component of the address.
     */
    static jobTitle: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the organization component of the address.
     */
    static organization: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the street address component of the address.
     */
    static street: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the city component of the address.
     */
    static city: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the state or province component of the address.
     */
    static state: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the zip code or postal code component of the address.
     */
    static zip: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the country or region component of the address.
     */
    static country: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the phone number component of the address.
     */
    static phone: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the airline of a transit result.
     */
    static airline: Foundation.NSTextCheckingKey
    /**
     * A key that corresponds to the flight component of a transit result.
     */
    static flight: Foundation.NSTextCheckingKey
}