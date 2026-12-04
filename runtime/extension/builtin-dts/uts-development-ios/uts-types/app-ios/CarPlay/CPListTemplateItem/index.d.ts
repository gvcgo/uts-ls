import * as Swift from 'Swift';

/**
 * A description of the common properties of all list item types.
 */
export interface CPListTemplateItem<CPListTemplateItem> extends NSObjectProtocol{
    /**
     * The item’s primary text.
     */
    text: Swift.String
    /**
     * An opaque value for the list item.
     */
    userInfo: any
    /**
     * A Boolean value that indicates if the item is enabled.
     */
    isEnabled: Swift.Bool
}