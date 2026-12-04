export * from "./PropertyListFormat"
export * from "./MutabilityOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that converts between a property list and one of several serialized representations.
 */
export class PropertyListSerialization extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value that indicates whether a given property list is valid for a given format.
     * @paramLabel _
     * @paramLabel isValidFor
     */
    static propertyList(param1: any, isValidFor: Foundation.PropertyListSerialization.PropertyListFormat): Swift.Bool;
    /**
     * Returns an 
 object containing a given property list in a specified format.
     * @paramLabel fromPropertyList
     * @paramLabel format
     * @paramLabel options
     */
    static data(fromPropertyList: any, format: Foundation.PropertyListSerialization.PropertyListFormat, options: Swift.Int): Foundation.Data;
    /**
     * Writes a property list to the specified stream.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel format
     * @paramLabel options
     * @paramLabel error
     */
    static writePropertyList(param1: any, to: Foundation.OutputStream, format: Foundation.PropertyListSerialization.PropertyListFormat, options: Swift.Int, error: Swift.AutoreleasingUnsafeMutablePointer): Swift.Int;
    /**
     * Returns a Boolean value that indicates whether a given property list is valid for a given format.
     * @paramLabel from
     * @paramLabel options
     * @paramLabel format
     */
    static propertyList(from: Foundation.Data, options: Foundation.PropertyListSerialization.MutabilityOptions, format: Swift.UnsafeMutablePointer<Foundation.PropertyListSerialization.PropertyListFormat>): any;
    /**
     * Returns a Boolean value that indicates whether a given property list is valid for a given format.
     * @paramLabel with
     * @paramLabel options
     * @paramLabel format
     */
    static propertyList(_with: Foundation.InputStream, options: Foundation.PropertyListSerialization.MutabilityOptions, format: Swift.UnsafeMutablePointer<Foundation.PropertyListSerialization.PropertyListFormat>): any;
    /**
     * This method is obsolete and will be deprecated soon.
     * @paramLabel _
     * @paramLabel format
     * @paramLabel errorDescription
     */
    static dataFromPropertyList(param1: any, format: Foundation.PropertyListSerialization.PropertyListFormat, errorDescription: Swift.UnsafeMutablePointer): Foundation.Data;
    /**
     * This method is deprecated. Use 
 instead.
     * @paramLabel _
     * @paramLabel mutabilityOption
     * @paramLabel format
     * @paramLabel errorDescription
     */
    static propertyListFromData(param1: Foundation.Data, mutabilityOption: Foundation.PropertyListSerialization.MutabilityOptions, format: Swift.UnsafeMutablePointer<Foundation.PropertyListSerialization.PropertyListFormat>, errorDescription: Swift.UnsafeMutablePointer): any;
    constructor();
}