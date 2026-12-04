import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Data-access specifications that declare how items should be handled.
 */
export class NSItemProviderFileOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * A data-access specification declaring that items should open in place, rather than being copied.
     */
    static openInPlace: Foundation.NSItemProviderFileOptions
}