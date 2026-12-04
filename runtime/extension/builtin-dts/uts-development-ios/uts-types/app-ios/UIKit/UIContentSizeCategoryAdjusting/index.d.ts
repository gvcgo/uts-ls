import * as Swift from 'Swift';

/**
 * A collection of methods that give controls an easy way to adopt automatic adjustment to content category changes.
 */
export interface UIContentSizeCategoryAdjusting<UIContentSizeCategoryAdjusting> extends NSObjectProtocol{
    /**
     * A Boolean that indicates whether the object automatically updates its font when the device’s content size category changes.
     */
    adjustsFontForContentSizeCategory: Swift.Bool
}