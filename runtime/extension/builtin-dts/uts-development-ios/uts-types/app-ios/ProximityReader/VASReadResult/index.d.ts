export * from "./ReadEntry"

import * as ProximityReader from 'ProximityReader';
import * as Swift from 'Swift';

/**
 * The result of a request to read loyalty card information.
 */
export class VASReadResult{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.String
    /**
     * The list of loyalty reward card entries received from the customer.
     */
    entries: ProximityReader.VASReadResult.ReadEntry[]
    /**
     * Creates a new result object with the specified identifier and customer entries.
     * @paramLabel id
     * @paramLabel entries
     */
    constructor(id: Swift.String, entries: ProximityReader.VASReadResult.ReadEntry[]);
}