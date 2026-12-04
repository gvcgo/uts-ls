import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that decodes instances of data types from a property list.
 */
export class PropertyListDecoder{
    /**
     * A dictionary you use to customize decoding by providing contextual information.
     */
    userInfo: 
    /**
     * Creates a new, reusable property list decoder.
     */
    constructor();
    /**
     * @paramLabel _
     * @paramLabel from
     */
    decode<T>(param1: T, from: Foundation.Data): T;
    /**
     * @paramLabel _
     * @paramLabel from
     * @paramLabel format
     */
    decode<T>(param1: T, from: Foundation.Data, format: Foundation.PropertyListSerialization.PropertyListFormat): T;
}