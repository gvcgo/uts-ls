export * from "./ErrorCode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An item provider for conveying data or a file between processes during drag-and-drop or copy/paste activities, or from a host app to an app extension.
 */
export class NSItemProvider extends ObjectiveC.NSObject{
    /**
     * Initializes a new item provider, employing a specified object’s type identifiers to specify the data representations eligible to be loaded by the provider.
     */
    constructor();
    /**
     * Registers a data-backed representation for an item, specifiying item visibility and a load handler.
     * @paramLabel forTypeIdentifier
     * @paramLabel visibility
     * @paramLabel loadHandler
     */
    registerDataRepresentation(forTypeIdentifier: Swift.String, visibility: Foundation.NSItemProviderRepresentationVisibility, loadHandler: (param0: (param0: [Foundation.Data, Error])=> void)=> Foundation.Progress): void;
    /**
     * Registers a file-backed representation for an item, specifying file options, item visibility, and a load handler.
     * @paramLabel forTypeIdentifier
     * @paramLabel fileOptions
     * @paramLabel visibility
     * @paramLabel loadHandler
     */
    registerFileRepresentation(forTypeIdentifier: Swift.String, fileOptions: Foundation.NSItemProviderFileOptions, visibility: Foundation.NSItemProviderRepresentationVisibility, loadHandler: (param0: (param0: [Foundation.URL, Swift.Bool, Error])=> void)=> Foundation.Progress): void;
    /**
     * Returns the array of type identifiers for the item provider, listed in the same order in which they were registered.
     */
    registeredTypeIdentifiers: Swift.String[]
    /**
     * Returns an array with a subset of type identifiers for the item provider, according to the specified file options, listed in the same order in which they were registered.
     * @paramLabel fileOptions
     */
    registeredTypeIdentifiers(fileOptions: Foundation.NSItemProviderFileOptions): Swift.String[];
    /**
     * A convenience method equivalent to the 
 method, but with the 
 parameter set to a value of 
.
     * @paramLabel _
     */
    hasItemConformingToTypeIdentifier(param1: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether an item provider contains a data representation conforming to a specified uniform type identifier (UTI) and to specified open-in-place behavior.
     * @paramLabel toTypeIdentifier
     * @paramLabel fileOptions
     */
    hasRepresentationConforming(toTypeIdentifier: Swift.String, fileOptions: Foundation.NSItemProviderFileOptions): Swift.Bool;
    /**
     * Asynchronously copies the provided, typed data into a 
 object, returning a 
 object.
     * @paramLabel forTypeIdentifier
     * @paramLabel completionHandler
     */
    loadDataRepresentation(forTypeIdentifier: Swift.String, completionHandler: (param0: [Foundation.Data, Error])=> void): Foundation.Progress;
    /**
     * Asynchronously writes a copy of the provided, typed data to a temporary file, returning a 
 object.
     * @paramLabel forTypeIdentifier
     * @paramLabel completionHandler
     */
    loadFileRepresentation(forTypeIdentifier: Swift.String, completionHandler: (param0: [Foundation.URL, Error])=> void): Foundation.Progress;
    /**
     * Asynchronously opens a file in place, if doing so is possible, returning a 
 object.
     * @paramLabel forTypeIdentifier
     * @paramLabel completionHandler
     */
    loadInPlaceFileRepresentation(forTypeIdentifier: Swift.String, completionHandler: (param0: [Foundation.URL, Swift.Bool, Error])=> void): Foundation.Progress;
    /**
     * The filename to use when writing the provided data to a file on disk.
     */
    suggestedName: Swift.String
    /**
     * Initializes a new item provider, employing a specified object’s type identifiers to specify the data representations eligible to be loaded by the provider.
     * @paramLabel object
     */
    constructor(object: Foundation.NSItemProviderWriting);
    /**
     * Lazily adds representations of a specified object to an item provider, based on the object’s implementation of the 
 protocol and adhering to a visibility specification.
     * @paramLabel _
     * @paramLabel visibility
     */
    registerObject(param1: Foundation.NSItemProviderWriting, visibility: Foundation.NSItemProviderRepresentationVisibility): void;
    /**
     * Lazily adds representations of a specified object to an item provider, based on the object’s implementation of the 
 protocol and adhering to a visibility specification.
     * @paramLabel ofClass
     * @paramLabel visibility
     * @paramLabel loadHandler
     */
    registerObject(ofClass: Foundation.NSItemProviderWriting.Type, visibility: Foundation.NSItemProviderRepresentationVisibility, loadHandler: (param0: (param0: [Foundation.NSItemProviderWriting, Error])=> void)=> Foundation.Progress): void;
    /**
     * Returns a Boolean value indicating whether an item provider can load objects of a given class.
     * @paramLabel ofClass
     */
    canLoadObject(ofClass: Foundation.NSItemProviderReading.Type): Swift.Bool;
    /**
     * Asynchronously loads an object of a specified class to an item provider, returning a 
 object.
     * @paramLabel ofClass
     * @paramLabel completionHandler
     */
    loadObject(ofClass: Foundation.NSItemProviderReading.Type, completionHandler: (param0: [Foundation.NSItemProviderReading, Error])=> void): Foundation.Progress;
    /**
     * Initializes a new item provider, employing a specified object’s type identifiers to specify the data representations eligible to be loaded by the provider.
     * @paramLabel item
     * @paramLabel typeIdentifier
     */
    constructor(item: Foundation.NSSecureCoding, typeIdentifier: Swift.String);
    /**
     * Initializes a new item provider, employing a specified object’s type identifiers to specify the data representations eligible to be loaded by the provider.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Lazily registers an item, according to the 
 type coercion policy.
     * @paramLabel forTypeIdentifier
     * @paramLabel loadHandler
     */
    registerItem(forTypeIdentifier: Swift.String, loadHandler: (param0: [(param0: [Foundation.NSSecureCoding, Error])=> void, Swift.AnyObject.Type, ])=> void): void;
    /**
     * Loads the item’s data and coerces it (as needed) to the specified type.
     * @paramLabel forTypeIdentifier
     * @paramLabel options
     * @paramLabel completionHandler
     */
    loadItem(forTypeIdentifier: Swift.String, options: , completionHandler: (param0: [Foundation.NSSecureCoding, Error])=> void): void;
    /**
     * Loads the item’s data and coerces it (as needed) to the specified type.
     * @paramLabel forTypeIdentifier
     * @paramLabel options
     */
    loadItem(forTypeIdentifier: Swift.String, options: ): Foundation.NSSecureCoding;
    /**
     * The error domain associated with the 
 class.
     */
    static errorDomain: Swift.String
    /**
     * The custom preview image handler block for the item provider.
     */
    previewImageHandler: (param0: [(param0: [Foundation.NSSecureCoding, Error])=> void, Swift.AnyObject.Type, ])=> void
    /**
     * Loads the preview image for the item that is represented by the item provider.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    loadPreviewImage(options: , completionHandler: Foundation.NSItemProvider.CompletionHandler): void;
    /**
     * Loads the preview image for the item that is represented by the item provider.
     * @paramLabel options
     */
    loadPreviewImage(options: ): Foundation.NSSecureCoding;
    /**
     * Lazily adds representations of a specified object to an item provider, based on the object’s implementation of the 
 protocol and adhering to a visibility specification.
     * @paramLabel ofClass
     * @paramLabel visibility
     * @paramLabel loadHandler
     */
    registerObject<T, T._ObjectiveCType>(ofClass: T, visibility: Foundation.NSItemProviderRepresentationVisibility, loadHandler: (param0: (param0: [T, Error])=> void)=> Foundation.Progress): void;
    /**
     * Returns a Boolean value indicating whether an item provider can load objects of a given class.
     * @paramLabel ofClass
     */
    canLoadObject<T, T._ObjectiveCType>(ofClass: T): Swift.Bool;
    /**
     * Asynchronously loads an object of a specified class to an item provider, returning a 
 object.
     * @paramLabel ofClass
     * @paramLabel completionHandler
     */
    loadObject<T, T._ObjectiveCType>(ofClass: T, completionHandler: (param0: [T, Error])=> void): Foundation.Progress;
}