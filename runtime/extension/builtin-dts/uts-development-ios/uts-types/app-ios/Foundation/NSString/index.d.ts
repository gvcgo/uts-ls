export * from "./EnumerationOptions"
export * from "./EncodingConversionOptions"
export * from "./CompareOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A static, plain-text Unicode string object that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSString extends ObjectiveC.NSObject{
    /**
     * The number of UTF-16 code units in the receiver.
     */
    length: Swift.Int
    /**
     * Returns the character at a given UTF-16 code unit index.
     * @paramLabel at
     */
    character(at: Swift.Int): Swift.UInt16;
    /**
     * Create an instance initialized to 
.
     */
    constructor();
    /**
     * Create an instance initialized to 
.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a new string containing the characters of the receiver up to, but not including, the one at a given index.
     * @paramLabel from
     */
    substring(from: Swift.Int): Swift.String;
    /**
     * Returns a new string containing the characters of the receiver up to, but not including, the one at a given index.
     * @paramLabel to
     */
    substring(to: Swift.Int): Swift.String;
    /**
     * Returns a new string containing the characters of the receiver up to, but not including, the one at a given index.
     * @paramLabel with
     */
    substring(_with: Foundation._NSRange): Swift.String;
    /**
     * Copies all characters from the receiver into a given buffer.
     * @paramLabel _
     * @paramLabel range
     */
    getCharacters(param1: Swift.UnsafeMutablePointer<Swift.UInt16>, range: Foundation._NSRange): void;
    /**
     * Compares the string using the specified options and returns the lexical ordering for the range.
     * @paramLabel _
     */
    compare(param1: Swift.String): Foundation.ComparisonResult;
    /**
     * Compares the string using the specified options and returns the lexical ordering for the range.
     * @paramLabel _
     * @paramLabel options
     */
    compare(param1: Swift.String, options: Foundation.NSString.CompareOptions): Foundation.ComparisonResult;
    /**
     * Compares the string using the specified options and returns the lexical ordering for the range.
     * @paramLabel _
     * @paramLabel options
     * @paramLabel range
     */
    compare(param1: Swift.String, options: Foundation.NSString.CompareOptions, range: Foundation._NSRange): Foundation.ComparisonResult;
    /**
     * Compares the string using the specified options and returns the lexical ordering for the range.
     * @paramLabel _
     * @paramLabel options
     * @paramLabel range
     * @paramLabel locale
     */
    compare(param1: Swift.String, options: Foundation.NSString.CompareOptions, range: Foundation._NSRange, locale: any): Foundation.ComparisonResult;
    /**
     * Returns the result of invoking 
 with 
 as the only option.
     * @paramLabel _
     */
    caseInsensitiveCompare(param1: Swift.String): Foundation.ComparisonResult;
    /**
     * Compares the string and a given string using a localized comparison.
     * @paramLabel _
     */
    localizedCompare(param1: Swift.String): Foundation.ComparisonResult;
    /**
     * Compares the string with a given string using a case-insensitive, localized, comparison. 
     * @paramLabel _
     */
    localizedCaseInsensitiveCompare(param1: Swift.String): Foundation.ComparisonResult;
    /**
     * Compares strings as sorted by the Finder.
     * @paramLabel _
     */
    localizedStandardCompare(param1: Swift.String): Foundation.ComparisonResult;
    /**
     * Returns a Boolean value that indicates whether a given string is equal to the receiver using a literal Unicode-based comparison.
     * @paramLabel to
     */
    isEqual(to: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a given string matches the beginning characters of the receiver.
     * @paramLabel _
     */
    hasPrefix(param1: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a given string matches the ending characters of the receiver. 
     * @paramLabel _
     */
    hasSuffix(param1: Swift.String): Swift.Bool;
    /**
     * Returns a string containing characters the receiver and a given string have in common, starting from the beginning of each up to the first characters that aren’t equivalent.
     * @paramLabel with
     * @paramLabel options
     */
    commonPrefix(_with: Swift.String, options: Foundation.NSString.CompareOptions): Swift.String;
    /**
     * Returns a Boolean value indicating whether the string contains a given string by performing a case-sensitive, locale-unaware search.
     * @paramLabel _
     */
    contains(param1: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the string contains a given string by performing a case-insensitive, locale-aware search.
     * @paramLabel _
     */
    localizedCaseInsensitiveContains(param1: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the string contains a given string by performing a case and diacritic insensitive, locale-aware search.
     * @paramLabel _
     */
    localizedStandardContains(param1: Swift.String): Swift.Bool;
    /**
     * Finds and returns the range of the first occurrence of a given string within the string by performing a case and diacritic insensitive, locale-aware search.
     * @paramLabel of
     */
    localizedStandardRange(of: Swift.String): Foundation._NSRange;
    /**
     * Finds and returns the range of the first occurrence of a given string within a given range of the string, subject to given options, using the specified locale, if any.
     * @paramLabel of
     */
    range(of: Swift.String): Foundation._NSRange;
    /**
     * Finds and returns the range of the first occurrence of a given string within a given range of the string, subject to given options, using the specified locale, if any.
     * @paramLabel of
     * @paramLabel options
     */
    range(of: Swift.String, options: Foundation.NSString.CompareOptions): Foundation._NSRange;
    /**
     * Finds and returns the range of the first occurrence of a given string within a given range of the string, subject to given options, using the specified locale, if any.
     * @paramLabel of
     * @paramLabel options
     * @paramLabel range
     */
    range(of: Swift.String, options: Foundation.NSString.CompareOptions, range: Foundation._NSRange): Foundation._NSRange;
    /**
     * Finds and returns the range of the first occurrence of a given string within a given range of the string, subject to given options, using the specified locale, if any.
     * @paramLabel of
     * @paramLabel options
     * @paramLabel range
     * @paramLabel locale
     */
    range(of: Swift.String, options: Foundation.NSString.CompareOptions, range: Foundation._NSRange, locale: Foundation.Locale): Foundation._NSRange;
    /**
     * Finds and returns the range in the string of the first character from a given character set found in a given range with given options.
     * @paramLabel from
     */
    rangeOfCharacter(from: Foundation.CharacterSet): Foundation._NSRange;
    /**
     * Finds and returns the range in the string of the first character from a given character set found in a given range with given options.
     * @paramLabel from
     * @paramLabel options
     */
    rangeOfCharacter(from: Foundation.CharacterSet, options: Foundation.NSString.CompareOptions): Foundation._NSRange;
    /**
     * Finds and returns the range in the string of the first character from a given character set found in a given range with given options.
     * @paramLabel from
     * @paramLabel options
     * @paramLabel range
     */
    rangeOfCharacter(from: Foundation.CharacterSet, options: Foundation.NSString.CompareOptions, range: Foundation._NSRange): Foundation._NSRange;
    /**
     * Returns the range in the receiver of the composed character sequence located at a given index.
     * @paramLabel at
     */
    rangeOfComposedCharacterSequence(at: Swift.Int): Foundation._NSRange;
    /**
     * Returns the range in the string of the composed character sequences for a given range.
     * @paramLabel for
     */
    rangeOfComposedCharacterSequences(_for: Foundation._NSRange): Foundation._NSRange;
    /**
     * Returns a new string made by appending a given string to the receiver.
     * @paramLabel _
     */
    appending(param1: Swift.String): Swift.String;
    /**
     * The floating-point value of the string as a 
.
     */
    doubleValue: Swift.Double
    /**
     * The floating-point value of the string as a 
.
     */
    floatValue: Swift.Float
    /**
     * The integer value of the string.
     */
    intValue: Swift.Int32
    /**
     * The 
 value of the string.
     */
    integerValue: Swift.Int
    /**
     * The 
 value of the string.
     */
    longLongValue: Swift.Int64
    /**
     * The Boolean value of the string.
     */
    boolValue: Swift.Bool
    /**
     * An uppercase representation of the string.
     */
    uppercased: Swift.String
    /**
     * A lowercase representation of the string.
     */
    lowercased: Swift.String
    /**
     * A capitalized representation of the string.
     */
    capitalized: Swift.String
    /**
     * Returns a version of the string with all letters converted to uppercase, taking into account the current locale.
     */
    localizedUppercase: Swift.String
    /**
     * Returns a version of the string with all letters converted to lowercase, taking into account the current locale.
     */
    localizedLowercase: Swift.String
    /**
     * Returns a capitalized representation of the receiver using the current locale.
     */
    localizedCapitalized: Swift.String
    /**
     * Returns a version of the string with all letters converted to uppercase, taking into account the specified locale.
     * @paramLabel with
     */
    uppercased(_with: Foundation.Locale): Swift.String;
    /**
     * Returns a version of the string with all letters converted to lowercase, taking into account the specified locale.
     * @paramLabel with
     */
    lowercased(_with: Foundation.Locale): Swift.String;
    /**
     * Returns a capitalized representation of the receiver using the specified locale.
     * @paramLabel with
     */
    capitalized(_with: Foundation.Locale): Swift.String;
    /**
     * Returns by reference the beginning of the first line and the end of the last line touched by the given range.
     * @paramLabel _
     * @paramLabel end
     * @paramLabel contentsEnd
     * @paramLabel for
     */
    getLineStart(param1: Swift.UnsafeMutablePointer<Swift.Int>, end: Swift.UnsafeMutablePointer<Swift.Int>, contentsEnd: Swift.UnsafeMutablePointer<Swift.Int>, _for: Foundation._NSRange): void;
    /**
     * Returns the range of characters representing the line or lines containing a given range.
     * @paramLabel for
     */
    lineRange(_for: Foundation._NSRange): Foundation._NSRange;
    /**
     * Returns by reference the beginning of the first paragraph and the end of the last paragraph touched by the given range.
     * @paramLabel _
     * @paramLabel end
     * @paramLabel contentsEnd
     * @paramLabel for
     */
    getParagraphStart(param1: Swift.UnsafeMutablePointer<Swift.Int>, end: Swift.UnsafeMutablePointer<Swift.Int>, contentsEnd: Swift.UnsafeMutablePointer<Swift.Int>, _for: Foundation._NSRange): void;
    /**
     * Returns the range of characters representing the paragraph or paragraphs containing a given range.
     * @paramLabel for
     */
    paragraphRange(_for: Foundation._NSRange): Foundation._NSRange;
    /**
     * Enumerates the substrings of the specified type in the specified range of the string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel using
     */
    enumerateSubstrings(_in: Foundation._NSRange, options: Foundation.NSString.EnumerationOptions, using: (param0: [Swift.String, Foundation._NSRange, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Enumerates all the lines in the string.
     * @paramLabel _
     */
    enumerateLines(param1: (param0: [Swift.String, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * A null-terminated UTF8 representation of the string.
     */
    utf8String: Swift.UnsafePointer<Swift.Int8>
    /**
     * The fastest encoding to which the receiver may be converted without loss of information.
     */
    fastestEncoding: Swift.UInt
    /**
     * The smallest encoding to which the receiver can be converted without loss of information.
     */
    smallestEncoding: Swift.UInt
    /**
     * Returns an 
 object containing a representation of the receiver encoded using a given encoding.
     * @paramLabel using
     * @paramLabel allowLossyConversion
     */
    data(using: Swift.UInt, allowLossyConversion: Swift.Bool): Foundation.Data;
    /**
     * Returns an 
 object containing a representation of the receiver encoded using a given encoding.
     * @paramLabel using
     */
    data(using: Swift.UInt): Foundation.Data;
    /**
     * Returns a Boolean value that indicates whether the receiver can be converted to a given encoding without loss of information. 
     * @paramLabel to
     */
    canBeConverted(to: Swift.UInt): Swift.Bool;
    /**
     * Returns a representation of the receiver as a C string in the default C-string encoding.
     * @paramLabel using
     */
    cString(using: Swift.UInt): Swift.UnsafePointer<Swift.Int8>;
    /**
     * Converts the receiver’s content to the default C-string encoding and stores them in a given buffer. 
     * @paramLabel _
     * @paramLabel maxLength
     * @paramLabel encoding
     */
    getCString(param1: Swift.UnsafeMutablePointer<Swift.Int8>, maxLength: Swift.Int, encoding: Swift.UInt): Swift.Bool;
    /**
     * Gets a given range of characters as bytes in a specified encoding.
     * @paramLabel _
     * @paramLabel maxLength
     * @paramLabel usedLength
     * @paramLabel encoding
     * @paramLabel options
     * @paramLabel range
     * @paramLabel remaining
     */
    getBytes(param1: Swift.UnsafeMutableRawPointer, maxLength: Swift.Int, usedLength: Swift.UnsafeMutablePointer<Swift.Int>, encoding: Swift.UInt, options: Foundation.NSString.EncodingConversionOptions, range: Foundation._NSRange, remaining: Swift.UnsafeMutablePointer<Foundation._NSRange>): Swift.Bool;
    /**
     * Returns the maximum number of bytes needed to store the receiver in a given encoding.
     * @paramLabel using
     */
    maximumLengthOfBytes(using: Swift.UInt): Swift.Int;
    /**
     * Returns the number of bytes required to store the receiver in a given encoding.
     * @paramLabel using
     */
    lengthOfBytes(using: Swift.UInt): Swift.Int;
    /**
     * Returns a zero-terminated list of the encodings string objects support in the application’s environment.
     */
    static availableStringEncodings: Swift.UnsafePointer<Swift.UInt>
    /**
     * Returns a human-readable string giving the name of a given encoding.
     * @paramLabel of
     */
    static localizedName(of: Swift.UInt): Swift.String;
    /**
     * Returns the C-string encoding assumed for any method accepting a C string as an argument.
     */
    static defaultCStringEncoding: Swift.UInt
    /**
     * A string made by normalizing the string’s contents using the Unicode Normalization Form D.
     */
    decomposedStringWithCanonicalMapping: Swift.String
    /**
     * A string made by normalizing the string’s contents using the Unicode Normalization Form C.
     */
    precomposedStringWithCanonicalMapping: Swift.String
    /**
     * A string made by normalizing the receiver’s contents using the Unicode Normalization Form KD.
     */
    decomposedStringWithCompatibilityMapping: Swift.String
    /**
     * A string made by normalizing the receiver’s contents using the Unicode Normalization Form KC.
     */
    precomposedStringWithCompatibilityMapping: Swift.String
    /**
     * Returns an array containing substrings from the receiver that have been divided by characters in a given set.
     * @paramLabel separatedBy
     */
    components(separatedBy: Swift.String): Swift.String[];
    /**
     * Returns an array containing substrings from the receiver that have been divided by characters in a given set.
     * @paramLabel separatedBy
     */
    components(separatedBy: Foundation.CharacterSet): Swift.String[];
    /**
     * Returns a new string made by removing from both ends of the receiver characters contained in a given character set.
     * @paramLabel in
     */
    trimmingCharacters(_in: Foundation.CharacterSet): Swift.String;
    /**
     * Returns a new string formed from the receiver by either removing characters from the end, or by appending as many occurrences as necessary of a given pad string.
     * @paramLabel toLength
     * @paramLabel withPad
     * @paramLabel startingAt
     */
    padding(toLength: Swift.Int, withPad: Swift.String, startingAt: Swift.Int): Swift.String;
    /**
     * Creates a string suitable for comparison by removing the specified character distinctions from a string.
     * @paramLabel options
     * @paramLabel locale
     */
    folding(options: Foundation.NSString.CompareOptions, locale: Foundation.Locale): Swift.String;
    /**
     * Returns a new string in which all occurrences of a target string in a specified range of the receiver are replaced by another given string.
     * @paramLabel of
     * @paramLabel with
     * @paramLabel options
     * @paramLabel range
     */
    replacingOccurrences(of: Swift.String, _with: Swift.String, options: Foundation.NSString.CompareOptions, range: Foundation._NSRange): Swift.String;
    /**
     * Returns a new string in which all occurrences of a target string in a specified range of the receiver are replaced by another given string.
     * @paramLabel of
     * @paramLabel with
     */
    replacingOccurrences(of: Swift.String, _with: Swift.String): Swift.String;
    /**
     * Returns a new string in which the characters in a specified range of the receiver are replaced by a given string.
     * @paramLabel in
     * @paramLabel with
     */
    replacingCharacters(_in: Foundation._NSRange, _with: Swift.String): Swift.String;
    /**
     * Returns a new string by applying a specified transform to the string.
     * @paramLabel _
     * @paramLabel reverse
     */
    applyingTransform(param1: Foundation.StringTransform, reverse: Swift.Bool): Swift.String;
    /**
     * Writes the contents of the receiver to the location specified by a given URL.
     * @paramLabel to
     * @paramLabel atomically
     * @paramLabel encoding
     */
    write(to: Foundation.URL, atomically: Swift.Bool, encoding: Swift.UInt): void;
    /**
     * Writes the contents of the receiver to the location specified by a given URL.
     * @paramLabel toFile
     * @paramLabel atomically
     * @paramLabel encoding
     */
    write(toFile: Swift.String, atomically: Swift.Bool, encoding: Swift.UInt): void;
    /**
     * This 
 object.
     */
    description: Swift.String
    /**
     * An unsigned integer that can be used as a hash table address.
     */
    hash: Swift.Int
    /**
     * Create an instance initialized to 
.
     * @paramLabel charactersNoCopy
     * @paramLabel length
     * @paramLabel freeWhenDone
     */
    constructor(charactersNoCopy: Swift.UnsafeMutablePointer<Swift.UInt16>, length: Swift.Int, freeWhenDone: Swift.Bool);
    /**
     * Create an instance initialized to 
.
     * @paramLabel charactersNoCopy
     * @paramLabel length
     * @paramLabel deallocator
     */
    constructor(charactersNoCopy: Swift.UnsafeMutablePointer<Swift.UInt16>, length: Swift.Int, deallocator: (param0: [Swift.UnsafeMutablePointer<Swift.UInt16>, Swift.Int])=> void);
    /**
     * Create an instance initialized to 
.
     * @paramLabel characters
     * @paramLabel length
     */
    constructor(characters: Swift.UnsafePointer<Swift.UInt16>, length: Swift.Int);
    /**
     * Create an instance initialized to 
.
     * @paramLabel utf8String
     */
    constructor(utf8String: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Create an instance initialized to 
.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Create an instance initialized to 
.
     * @paramLabel format
     * @paramLabel arguments
     */
    constructor(format: Swift.String, arguments: Swift.CVaListPointer);
    /**
     * Create an instance initialized to 
.
     * @paramLabel format
     * @paramLabel locale
     * @paramLabel arguments
     */
    constructor(format: Swift.String, locale: any, arguments: Swift.CVaListPointer);
    /**
     * Create an instance initialized to 
.
     * @paramLabel data
     * @paramLabel encoding
     */
    constructor(data: Foundation.Data, encoding: Swift.UInt);
    /**
     * Create an instance initialized to 
.
     * @paramLabel bytes
     * @paramLabel length
     * @paramLabel encoding
     */
    constructor(bytes: Swift.UnsafeRawPointer, length: Swift.Int, encoding: Swift.UInt);
    /**
     * Create an instance initialized to 
.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel encoding
     * @paramLabel freeWhenDone
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, encoding: Swift.UInt, freeWhenDone: Swift.Bool);
    /**
     * Create an instance initialized to 
.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel encoding
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, encoding: Swift.UInt, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void);
    /**
     * Create an instance initialized to 
.
     * @paramLabel cString
     * @paramLabel encoding
     */
    constructor(cString: Swift.UnsafePointer<Swift.Int8>, encoding: Swift.UInt);
    /**
     * Create an instance initialized to 
.
     * @paramLabel contentsOf
     * @paramLabel encoding
     */
    constructor(contentsOf: Foundation.URL, encoding: Swift.UInt);
    /**
     * Create an instance initialized to 
.
     * @paramLabel contentsOfFile
     * @paramLabel encoding
     */
    constructor(contentsOfFile: Swift.String, encoding: Swift.UInt);
    /**
     * Create an instance initialized to 
.
     * @paramLabel contentsOf
     * @paramLabel usedEncoding
     */
    constructor(contentsOf: Foundation.URL, usedEncoding: Swift.UnsafeMutablePointer<Swift.UInt>);
    /**
     * Create an instance initialized to 
.
     * @paramLabel contentsOfFile
     * @paramLabel usedEncoding
     */
    constructor(contentsOfFile: Swift.String, usedEncoding: Swift.UnsafeMutablePointer<Swift.UInt>);
    /**
     * Returns the string encoding for the given data as detected by attempting to create a string according to the specified encoding options.
     * @paramLabel for
     * @paramLabel encodingOptions
     * @paramLabel convertedString
     * @paramLabel usedLossyConversion
     */
    static stringEncoding(_for: Foundation.Data, encodingOptions: , convertedString: Swift.AutoreleasingUnsafeMutablePointer, usedLossyConversion: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>): Swift.UInt;
    /**
     * Parses the receiver as a text representation of a property list, returning an 
, 
, 
, or 
 object, according to the topmost element.
     */
    propertyList(): any;
    /**
     * Returns a dictionary object initialized with the keys and values found in the receiver.
     */
    propertyListFromStringsFileFormat(): ;
    /**
     * Copies all characters from the receiver into a given buffer.
     * @paramLabel _
     */
    getCharacters(param1: Swift.UnsafeMutablePointer<Swift.UInt16>): void;
    /**
     * Returns a string variation suitable for the specified presentation width. 
     * @paramLabel _
     */
    variantFittingPresentationWidth(param1: Swift.Int): Swift.String;
    /**
     * Returns a string built from the strings in a given array by concatenating them with a path separator between each pair.
     * @paramLabel withComponents
     */
    static path(withComponents: Swift.String[]): Swift.String;
    /**
     * The file-system path components of the receiver.
     */
    pathComponents: Swift.String[]
    /**
     * A Boolean value that indicates whether the receiver represents an absolute path.
     */
    isAbsolutePath: Swift.Bool
    /**
     * The last path component of the receiver.
     */
    lastPathComponent: Swift.String
    /**
     * A new string made by deleting the last path component from the receiver, along with any final path separator.
     */
    deletingLastPathComponent: Swift.String
    /**
     * Returns a new string made by appending to the receiver a given string.
     * @paramLabel _
     */
    appendingPathComponent(param1: Swift.String): Swift.String;
    /**
     * The path extension, if any, of the string as interpreted as a path.
     */
    pathExtension: Swift.String
    /**
     * A new string made by deleting the extension (if any, and only the last) from the receiver.
     */
    deletingPathExtension: Swift.String
    /**
     * Returns a new string made by appending to the receiver an extension separator followed by a given extension.
     * @paramLabel _
     */
    appendingPathExtension(param1: Swift.String): Swift.String;
    /**
     * A new string that replaces the current home directory portion of the current path with a tilde (
) character.
     */
    abbreviatingWithTildeInPath: Swift.String
    /**
     * A new string made by expanding the initial component of the receiver to its full path value.
     */
    expandingTildeInPath: Swift.String
    /**
     * A new string made by removing extraneous path components from the receiver.
     */
    standardizingPath: Swift.String
    /**
     * A new string made from the receiver by resolving all symbolic links and standardizing path. 
     */
    resolvingSymlinksInPath: Swift.String
    /**
     * Returns an array of strings made by separately appending to the receiver each string in a given array.
     * @paramLabel byAppendingPaths
     */
    strings(byAppendingPaths: Swift.String[]): Swift.String[];
    /**
     * Interprets the receiver as a path in the file system and attempts to perform filename completion, returning a numeric value that indicates whether a match was possible, and by reference the longest path that matches the receiver. 
     * @paramLabel into
     * @paramLabel caseSensitive
     * @paramLabel matchesInto
     * @paramLabel filterTypes
     */
    completePath(into: Swift.AutoreleasingUnsafeMutablePointer, caseSensitive: Swift.Bool, matchesInto: Swift.AutoreleasingUnsafeMutablePointer, filterTypes: Swift.String[]): Swift.Int;
    /**
     * A file system-specific representation of the receiver. 
     */
    fileSystemRepresentation: Swift.UnsafePointer<Swift.Int8>
    /**
     * Interprets the receiver as a system-independent path and fills a buffer with a C-string in a format and encoding suitable for use with file-system calls.
     * @paramLabel _
     * @paramLabel maxLength
     */
    getFileSystemRepresentation(param1: Swift.UnsafeMutablePointer<Swift.Int8>, maxLength: Swift.Int): Swift.Bool;
    /**
     * Returns a new string made from the receiver by replacing all characters not in the specified set with percent-encoded characters.
     * @paramLabel withAllowedCharacters
     */
    addingPercentEncoding(withAllowedCharacters: Foundation.CharacterSet): Swift.String;
    /**
     * Returns a new string made from the receiver by replacing all percent encoded sequences with the matching UTF-8 characters.
     */
    removingPercentEncoding: Swift.String
    /**
     * Returns a representation of the receiver using a given encoding to determine the percent escapes necessary to convert the receiver into a legal URL string.
     * @paramLabel using
     */
    addingPercentEscapes(using: Swift.UInt): Swift.String;
    /**
     * Returns a new string made by replacing in the receiver all percent escapes with the matching characters as determined by a given encoding.
     * @paramLabel using
     */
    replacingPercentEscapes(using: Swift.UInt): Swift.String;
    /**
     * Returns an array of linguistic tags for the specified range and requested tags within the receiving string.
     * @paramLabel in
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel orthography
     * @paramLabel tokenRanges
     */
    linguisticTags(_in: Foundation._NSRange, scheme: Foundation.NSLinguisticTagScheme, options: Foundation.NSLinguisticTagger.Options, orthography: Foundation.NSOrthography, tokenRanges: Swift.AutoreleasingUnsafeMutablePointer): Foundation.NSLinguisticTag[];
    /**
     * Performs linguistic analysis on the specified string by enumerating the specific range of the string, providing the Block with the located tags.
     * @paramLabel in
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel orthography
     * @paramLabel using
     */
    enumerateLinguisticTags(_in: Foundation._NSRange, scheme: Foundation.NSLinguisticTagScheme, options: Foundation.NSLinguisticTagger.Options, orthography: Foundation.NSOrthography, using: (param0: [Foundation.NSLinguisticTag, Foundation._NSRange, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Create an instance initialized to 
.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.StaticString);
    /**
     * Create an instance initialized to 
.
     * @paramLabel format
     * @paramLabel _
     */
    constructor(format: Foundation.NSString, param2: Swift.CVarArg[]);
    /**
     * Create an instance initialized to 
.
     * @paramLabel format
     * @paramLabel locale
     * @paramLabel _
     */
    constructor(format: Foundation.NSString, locale: Foundation.Locale, param3: Swift.CVarArg[]);
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static localizedStringWithFormat(param1: Foundation.NSString, param2: Swift.CVarArg[]): NSString;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    appendingFormat(param1: Foundation.NSString, param2: Swift.CVarArg[]): Foundation.NSString;
    /**
     * Create an instance initialized to 
.
     * @paramLabel string
     */
    constructor(_string: Foundation.NSString);
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}