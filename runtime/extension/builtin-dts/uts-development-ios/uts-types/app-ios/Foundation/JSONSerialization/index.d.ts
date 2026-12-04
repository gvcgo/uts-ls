export * from "./WritingOptions"
export * from "./ReadingOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that converts between JSON and the equivalent Foundation objects.
 */
export class JSONSerialization extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value that indicates whether the serializer can convert a given object to JSON data.
     * @paramLabel _
     */
    static isValidJSONObject(param1: any): Swift.Bool;
    /**
     * Returns JSON data from a Foundation object.
     * @paramLabel withJSONObject
     * @paramLabel options
     */
    static data(withJSONObject: any, options: Foundation.JSONSerialization.WritingOptions): Foundation.Data;
    /**
     * Returns a Foundation object from JSON data in a given stream.
     * @paramLabel with
     * @paramLabel options
     */
    static jsonObject(_with: Foundation.Data, options: Foundation.JSONSerialization.ReadingOptions): any;
    /**
     * Writes a given JSON object to a stream.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel options
     * @paramLabel error
     */
    static writeJSONObject(param1: any, to: Foundation.OutputStream, options: Foundation.JSONSerialization.WritingOptions, error: Swift.AutoreleasingUnsafeMutablePointer): Swift.Int;
    /**
     * Returns a Foundation object from JSON data in a given stream.
     * @paramLabel with
     * @paramLabel options
     */
    static jsonObject(_with: Foundation.InputStream, options: Foundation.JSONSerialization.ReadingOptions): any;
    constructor();
}