export * from "./KeyDecodingStrategy"
export * from "./NonConformingFloatDecodingStrategy"
export * from "./DataDecodingStrategy"
export * from "./DateDecodingStrategy"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that decodes instances of a data type from JSON objects.
 */
export class JSONDecoder{
    /**
     * The strategy used when decoding dates from part of a JSON object.
     */
    dateDecodingStrategy: Foundation.JSONDecoder.DateDecodingStrategy
    /**
     * The strategy that a decoder uses to decode raw data.
     */
    dataDecodingStrategy: Foundation.JSONDecoder.DataDecodingStrategy
    /**
     * The strategy used by a decoder when it encounters exceptional floating-point values.
     */
    nonConformingFloatDecodingStrategy: Foundation.JSONDecoder.NonConformingFloatDecodingStrategy
    /**
     * A value that determines how to decode a type’s coding keys from JSON keys.
     */
    keyDecodingStrategy: Foundation.JSONDecoder.KeyDecodingStrategy
    /**
     * A dictionary you use to customize the decoding process by providing contextual information.
     */
    userInfo: 
    /**
     * Specifies that decoding supports the JSON5 syntax.
     */
    allowsJSON5: Swift.Bool
    /**
     * Specifies that decoding assumes the top level of the JSON data is a dictionary, even if it doesn’t begin and end with braces.
     */
    assumesTopLevelDictionary: Swift.Bool
    /**
     * Creates a new, reusable JSON decoder with the default formatting settings and decoding strategies.
     */
    constructor();
    /**
     * @paramLabel _
     * @paramLabel from
     */
    decode<T>(param1: T, from: Foundation.Data): T;
}