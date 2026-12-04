import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * A structure that contains the file type and file creator codes for an item.
 */
export class NSFileProviderTypeAndCreator{
    /**
     * Creates a structure that contains the provided type and creator codes.
     */
    constructor();
    /**
     * Creates a structure that contains the provided type and creator codes.
     * @paramLabel type
     * @paramLabel creator
     */
    constructor(type: Swift.UInt32, creator: Swift.UInt32);
}