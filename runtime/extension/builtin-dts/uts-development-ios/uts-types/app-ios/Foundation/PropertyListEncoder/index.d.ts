import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that encodes instances of data types to a property list.
 */
export class PropertyListEncoder{
    /**
     * A value that determines which property list format is used during encoding.
     */
    outputFormat: Foundation.PropertyListSerialization.PropertyListFormat
    /**
     * A dictionary you use to customize the encoding process by providing contextual information.
     */
    userInfo: 
    /**
     * Creates a new, reusable property list encoder with the default formatting settings.
     */
    constructor();
    /**
     * @paramLabel _
     */
    encode<Value>(param1: Value): Foundation.Data;
}