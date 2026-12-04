import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The protocol you implement on a class to allow an item provider to create an instance of the class.
 */
export interface NSItemProviderReading<NSItemProviderReading> extends NSObjectProtocol{
    /**
     * An array of UTI strings representing the data types supported by the class.
     */
    /**
     * Creates a new instance of a class using the given data and UTI string.
     * @paramLabel withItemProviderData
     * @paramLabel typeIdentifier
     */
}

export namespace NSItemProviderReading{
    export var readableTypeIdentifiersForItemProvider: Swift.String[]
    export function object<NSItemProviderReading>(withItemProviderData: Foundation.Data, typeIdentifier: Swift.String): NSItemProviderReading;
}