export * from "./Index"
export * from "./Entry"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Network from 'Network';

/**
 * A dictionary representing a TXT record in a DNS packet.
 */
export class NWTXTRecord{
    /**
     * Initializes a TXT record with a dictionary of strings.
     * @paramLabel _
     */
    constructor(param1: );
    /**
     * Initializes a TXT record with a dictionary of strings.
     * @paramLabel _
     */
    constructor(param1: Foundation.Data);
    /**
     * Removes an entry from a TXT record dictionary.
     * @paramLabel key
     */
    removeEntry(key: Swift.String): Swift.Bool;
    /**
     * Accesses an entry in a TXT record dictionary. 
     * @paramLabel for
     */
    getEntry(_for: Swift.String): Network.NWTXTRecord.Entry;
    data: Foundation.Data
    /**
     * Sets an entry in a TXT record dictionary.
     * @paramLabel _
     * @paramLabel for
     */
    setEntry(param1: Network.NWTXTRecord.Entry, _for: Swift.String): Swift.Bool;
    /**
     * The TXT record as a dictionary of strings.
     */
    dictionary: 
    startIndex: Network.NWTXTRecord.Index
    endIndex: Network.NWTXTRecord.Index
    /**
     * Returns an index that is the specified distance from the given index, unless that distance is beyond a given limiting index.
     * @paramLabel after
     */
    index(after: Network.NWTXTRecord.Index): Network.NWTXTRecord.Index;
    debugDescription: Swift.String
}