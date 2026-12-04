export * from "./Merchant"

import * as Swift from 'Swift';
import * as ProximityReader from 'ProximityReader';

/**
 * A request to read a contactless loyalty card and retrieve loyalty program
 
identifiers for the person.
 */
export class VASRequest{
    /**
     * The list of merchants to match against the user’s Wallet content or loyalty card.
     */
    vasMerchants: ProximityReader.VASRequest.Merchant[]
    /**
     * The localized name of the loyalty program.
     */
    localizedVASType: Swift.String
    /**
     * Creates a request to read loyalty card service information.
     * @paramLabel vasMerchants
     * @paramLabel localizedVASType
     */
    constructor(vasMerchants: ProximityReader.VASRequest.Merchant[], localizedVASType: Swift.String);
}