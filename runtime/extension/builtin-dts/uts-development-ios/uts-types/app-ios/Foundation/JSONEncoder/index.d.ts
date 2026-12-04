export * from "./KeyEncodingStrategy"
export * from "./NonConformingFloatEncodingStrategy"
export * from "./DataEncodingStrategy"
export * from "./DateEncodingStrategy"
export * from "./OutputFormatting"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that encodes instances of a data type as JSON objects.
 */
export class JSONEncoder{
    /**
     * A value that determines the readability, size, and element order of the encoded JSON object.
     */
    outputFormatting: Foundation.JSONEncoder.OutputFormatting
    /**
     * The strategy used when encoding dates as part of a JSON object.
     */
    dateEncodingStrategy: Foundation.JSONEncoder.DateEncodingStrategy
    /**
     * The strategy that an encoder uses to encode raw data.
     */
    dataEncodingStrategy: Foundation.JSONEncoder.DataEncodingStrategy
    /**
     * The strategy used by an encoder when it encounters exceptional floating-point values.
     */
    nonConformingFloatEncodingStrategy: Foundation.JSONEncoder.NonConformingFloatEncodingStrategy
    /**
     * A value that determines how to encode a  type’s coding keys as JSON keys.
     */
    keyEncodingStrategy: Foundation.JSONEncoder.KeyEncodingStrategy
    /**
     * A dictionary you use to customize the encoding process by providing contextual information.
     */
    userInfo: 
    /**
     * Creates a new, reusable JSON encoder with the default formatting settings and encoding strategies.
     */
    constructor();
    /**
     * @paramLabel _
     */
    encode<T>(param1: T): Foundation.Data;
}