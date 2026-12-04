import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A network endpoint specified as a Bonjour service name, type, and domain.
 */
export class NWBonjourServiceEndpoint extends NetworkExtension.NWEndpoint{
    /**
     * Create an endpoint with a Bonjour service name, type, and domain. All fields must be specified.
     * @paramLabel name
     * @paramLabel type
     * @paramLabel domain
     */
    constructor(name: Swift.String, type: Swift.String, domain: Swift.String);
    /**
     * The endpoint's Bonjour service name.
     */
    name: Swift.String
    /**
     * The endpoint's Bonjour service type, such as 
.
     */
    type: Swift.String
    /**
     * The endpoint's Bonjour service domain, such as 
.
     */
    domain: Swift.String
    /**
     * Create an endpoint with a Bonjour service name, type, and domain. All fields must be specified.
     */
    constructor();
}