export * from "./AttributeType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A description of an attribute of a Core Data entity.
 */
export class NSAttributeDescription extends CoreData.NSPropertyDescription{
    /**
     * The attribute’s type.
     */
    attributeType: CoreData.NSAttributeType
    /**
     * The class name that represents the attribute’s value.
     */
    attributeValueClassName: Swift.String
    /**
     * The default value of the attribute.
     */
    defaultValue: any
    /**
     * The version hash for the attribute.
     */
    versionHash: Foundation.Data
    /**
     * The name of the transformer to use for the attribute value.
     */
    valueTransformerName: Swift.String
    /**
     * A Boolean value that indicates whether the attribute allows external binary storage.
     */
    allowsExternalBinaryDataStorage: Swift.Bool
    /**
     * A Boolean value that indicates whether the attribute records its value in the persistent history transaction for a managed object’s deletion.
     */
    preservesValueInHistoryOnDeletion: Swift.Bool
    /**
     * A Boolean value that determines whether to encrypt the attribute’s value.
     */
    allowsCloudEncryption: Swift.Bool
    constructor();
    /**
     * The attribute’s type.
     */
    type: CoreData.NSAttributeDescription.AttributeType
}