import * as ObjectiveC from 'ObjectiveC';
import * as ClassKit from 'ClassKit';
import * as Swift from 'Swift';

/**
 * Activity information that is true or false, pass or fail, yes or no.
 */
export class CLSBinaryItem extends ClassKit.CLSActivityItem{
    /**
     * The value that the binary activity item takes.
     */
    value: Swift.Bool
    /**
     * The kind of outcome that the binary activity item represents.
     */
    valueType: ClassKit.CLSBinaryValueType
    /**
     * Initializes a new binary activity item of the given type.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel type
     */
    constructor(identifier: Swift.String, title: Swift.String, type: ClassKit.CLSBinaryValueType);
}