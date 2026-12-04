import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A structure that defines keys for the metadata associated with an activity items configuration.
 */
export class UIActivityItemsConfigurationMetadataKey{
    /**
     * Creates an activity items configuration metadata key with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates an activity items configuration metadata key with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key for the title.
     */
    static title: UIKit.UIActivityItemsConfigurationMetadataKey
    /**
     * A key for the message body.
     */
    static messageBody: UIKit.UIActivityItemsConfigurationMetadataKey
    static linkPresentationMetadata: UIKit.UIActivityItemsConfigurationMetadataKey
}