import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The protocol you implement on a class to allow an item provider to retrieve data from an instance of the class.
 */
export interface NSItemProviderWriting<NSItemProviderWriting> extends NSObjectProtocol{
    /**
     * An array of UTI strings representing the types of data that can be loaded for an item provider.
     */
    /**
     * An array of UTI strings representing the types of data that can be loaded for an item provider.
     */
    writableTypeIdentifiersForItemProvider: Swift.String[]
    /**
     * Asks the item provider for the representation visibility specification for the given UTI.
     * @paramLabel withTypeIdentifier
     */
    /**
     * Asks the item provider for the representation visibility specification for the given UTI.
     * @paramLabel withTypeIdentifier
     */
    itemProviderVisibilityForRepresentation<NSItemProviderWriting>(withTypeIdentifier: Swift.String): Foundation.NSItemProviderRepresentationVisibility;
    /**
     * Loads data of a particular type, identified by the given UTI.
     * @paramLabel withTypeIdentifier
     * @paramLabel forItemProviderCompletionHandler
     */
    loadData<NSItemProviderWriting>(withTypeIdentifier: Swift.String, forItemProviderCompletionHandler: (param0: [Foundation.Data, Error])=> void): Foundation.Progress;
}

export namespace NSItemProviderWriting{
    export var writableTypeIdentifiersForItemProvider: Swift.String[]
    export function itemProviderVisibilityForRepresentation<NSItemProviderWriting>(withTypeIdentifier: Swift.String): Foundation.NSItemProviderRepresentationVisibility;
}