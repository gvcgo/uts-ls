import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';

/**
 * An object that represents a type of data to load, send, or receive.
 */
export class UTTypeReference extends ObjectiveC.NSObject{
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel filenameExtension
     */
    constructor(filenameExtension: Swift.String);
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel filenameExtension
     * @paramLabel conformingTo
     */
    constructor(filenameExtension: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel mimeType
     */
    constructor(mimeType: Swift.String);
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel mimeType
     * @paramLabel conformingTo
     */
    constructor(mimeType: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * The string that represents the type.
     */
    identifier: Swift.String
    /**
     * The preferred filename extension for the type.
     */
    preferredFilenameExtension: Swift.String
    /**
     * The preferred MIME type for the type.
     */
    preferredMIMEType: Swift.String
    /**
     * A localized description of the type.
     */
    localizedDescription: Swift.String
    /**
     * The type’s version, if available.
     */
    version: Foundation.NSNumber
    /**
     * The reference URL for the type.
     */
    referenceURL: Foundation.URL
    /**
     * A Boolean value that indicates whether the system generates the type.
     */
    isDynamic: Swift.Bool
    /**
     * A Boolean value that indicates whether the system declares the type.
     */
    isDeclared: Swift.Bool
    /**
     * A Boolean value that indicates whether the type is in the public domain.
     */
    isPublic: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether a type conforms to the type.
     * @paramLabel to
     */
    conforms(to: UniformTypeIdentifiers.UTType): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a type is lower in a hierarchy than the type.
     * @paramLabel of
     */
    isSupertype(of: UniformTypeIdentifiers.UTType): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a type is higher in a hierarchy than the type.
     * @paramLabel of
     */
    isSubtype(of: UniformTypeIdentifiers.UTType): Swift.Bool;
    /**
     * The set of types the type directly or indirectly conforms to.
     */
    supertypes: Swift.Set<UniformTypeIdentifiers.UTType>
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel tag
     * @paramLabel tagClass
     * @paramLabel conformingTo
     */
    constructor(tag: Swift.String, tagClass: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * Returns an array of types from the provided tag and tag class.
     * @paramLabel tag
     * @paramLabel tagClass
     * @paramLabel conformingTo
     */
    static types(tag: Swift.String, tagClass: Swift.String, conformingTo: UniformTypeIdentifiers.UTType): UniformTypeIdentifiers.UTType[];
    /**
     * The tag specification dictionary of the type.
     */
    tags: 
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel exportedAs
     */
    constructor(exportedAs: Swift.String);
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel exportedAs
     * @paramLabel conformingTo
     */
    constructor(exportedAs: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel importedAs
     */
    constructor(importedAs: Swift.String);
    /**
     * Creates a type your app uses, but doesn’t own, based on an identifier and a supertype that it conforms to.
     * @paramLabel importedAs
     * @paramLabel conformingTo
     */
    constructor(importedAs: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
}