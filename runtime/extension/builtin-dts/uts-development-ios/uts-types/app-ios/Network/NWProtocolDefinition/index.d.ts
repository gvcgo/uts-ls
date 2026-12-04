import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * The abstract superclass for identifying a network protocol.
 */
export class NWProtocolDefinition{
    /**
     * The name of the protocol.
     */
    name: Swift.String
    /**
     * The description of the protocol definition.
     */
    debugDescription: Swift.String
}