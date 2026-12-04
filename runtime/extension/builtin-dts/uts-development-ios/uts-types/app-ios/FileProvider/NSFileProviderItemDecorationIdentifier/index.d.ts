import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * A decoration identifier defined in the File Provider extension’s information property list.
 */
export class NSFileProviderItemDecorationIdentifier{
    /**
     * Returns a new decoration identifier matching the provided value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Returns a new decoration identifier matching the provided value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
}