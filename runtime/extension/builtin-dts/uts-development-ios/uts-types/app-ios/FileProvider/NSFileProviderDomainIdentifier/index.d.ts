import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * A unique identifier for a file provider's domain.
 */
export class NSFileProviderDomainIdentifier{
    /**
     * Returns a newly initialized domain identifier. 
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Returns a newly initialized domain identifier. 
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
}