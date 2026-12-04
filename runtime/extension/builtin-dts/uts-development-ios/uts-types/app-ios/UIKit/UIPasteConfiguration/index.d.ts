import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The interface that an object implements to declare its ability to accept specific data types for pasting and for drag-and-drop activities.
 */
export class UIPasteConfiguration extends ObjectiveC.NSObject{
    /**
     * An array of UTI strings that specify the types accepted by the paste configuration.
     */
    acceptableTypeIdentifiers: Swift.String[]
    /**
     * Initializes a new paste configuration with the UTIs declared as supported by a specified class.
     */
    constructor();
    /**
     * Initializes a new paste configuration with the UTIs declared as supported by a specified class.
     * @paramLabel acceptableTypeIdentifiers
     */
    constructor(acceptableTypeIdentifiers: Swift.String[]);
    /**
     * Adds an array of UTI strings to a paste configuration, increasing the variety of types the paste configuration accepts.
     * @paramLabel _
     */
    addAcceptableTypeIdentifiers(param1: Swift.String[]): void;
    /**
     * Initializes a new paste configuration with the UTIs declared as supported by a specified class.
     * @paramLabel forAccepting
     */
    constructor(forAccepting: Foundation.NSItemProviderReading.Type);
    /**
     * Expands the array of accepted UTIs for a paste configuration, based on those declared as supported by a specified class.
     * @paramLabel forAccepting
     */
    addTypeIdentifiers(forAccepting: Foundation.NSItemProviderReading.Type): void;
    /**
     * Initializes a new paste configuration with the UTIs declared as supported by a specified class.
     * @paramLabel forAccepting
     */
    constructor<T, T._ObjectiveCType>(forAccepting: T);
    /**
     * Expands the array of accepted UTIs for a paste configuration, based on those declared as supported by a specified class.
     * @paramLabel forAccepting
     */
    addTypeIdentifiers<T, T._ObjectiveCType>(forAccepting: T): void;
}