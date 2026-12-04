import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * An object displaying localized text in search results related to your app.
 */
export class CSLocalizedString extends Foundation.NSString{
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel localizedStrings
     */
    constructor(localizedStrings: );
    /**
     * Returns the localized string for the current language.
     */
    localizedString(): Swift.String;
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     */
    constructor();
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel charactersNoCopy
     * @paramLabel length
     * @paramLabel freeWhenDone
     */
    constructor(charactersNoCopy: Swift.UnsafeMutablePointer<Swift.UInt16>, length: Swift.Int, freeWhenDone: Swift.Bool);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel charactersNoCopy
     * @paramLabel length
     * @paramLabel deallocator
     */
    constructor(charactersNoCopy: Swift.UnsafeMutablePointer<Swift.UInt16>, length: Swift.Int, deallocator: (param0: [Swift.UnsafeMutablePointer<Swift.UInt16>, Swift.Int])=> void);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel characters
     * @paramLabel length
     */
    constructor(characters: Swift.UnsafePointer<Swift.UInt16>, length: Swift.Int);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel utf8String
     */
    constructor(utf8String: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel format
     * @paramLabel arguments
     */
    constructor(format: Swift.String, arguments: Swift.CVaListPointer);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel format
     * @paramLabel locale
     * @paramLabel arguments
     */
    constructor(format: Swift.String, locale: any, arguments: Swift.CVaListPointer);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel data
     * @paramLabel encoding
     */
    constructor(data: Foundation.Data, encoding: Swift.UInt);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel bytes
     * @paramLabel length
     * @paramLabel encoding
     */
    constructor(bytes: Swift.UnsafeRawPointer, length: Swift.Int, encoding: Swift.UInt);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel encoding
     * @paramLabel freeWhenDone
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, encoding: Swift.UInt, freeWhenDone: Swift.Bool);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel encoding
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, encoding: Swift.UInt, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel cString
     * @paramLabel encoding
     */
    constructor(cString: Swift.UnsafePointer<Swift.Int8>, encoding: Swift.UInt);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel contentsOf
     * @paramLabel encoding
     */
    constructor(contentsOf: Foundation.URL, encoding: Swift.UInt);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel contentsOfFile
     * @paramLabel encoding
     */
    constructor(contentsOfFile: Swift.String, encoding: Swift.UInt);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel contentsOf
     * @paramLabel usedEncoding
     */
    constructor(contentsOf: Foundation.URL, usedEncoding: Swift.UnsafeMutablePointer<Swift.UInt>);
    /**
     * Initializes a 
 object with the specified dictionary of localized strings.
     * @paramLabel contentsOfFile
     * @paramLabel usedEncoding
     */
    constructor(contentsOfFile: Swift.String, usedEncoding: Swift.UnsafeMutablePointer<Swift.UInt>);
}