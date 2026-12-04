import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Possible keys for the 
 dictionary.
 */
export class URLThumbnailDictionaryItem{
    /**
     * Creates a thumbnail dictionary item key from the provided raw value string.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a thumbnail dictionary item key from the provided raw value string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A 1024 x 1024 pixel thumbnail as a 
 on iOS or an 
 in macOS.
     */
    static NSThumbnail1024x1024SizeKey: Foundation.URLThumbnailDictionaryItem
}