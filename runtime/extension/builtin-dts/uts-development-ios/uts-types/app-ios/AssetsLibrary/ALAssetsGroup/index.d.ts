import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AssetsLibrary from 'AssetsLibrary';
import * as Swift from 'Swift';

/**
 * An 
 object represents an ordered set of the assets managed by the Photos application. The order of the elements is the same as the user sees in the Photos application. An asset can belong to multiple assets groups.
 */
export class ALAssetsGroup extends ObjectiveC.NSObject{
    /**
     * Returns the group’s value for a given property.
     * @paramLabel forProperty
     */
    value(forProperty: Swift.String): Any;
    /**
     * Returns the group’s poster image
     */
    posterImage(): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Sets the filter for the group.
     * @paramLabel _
     */
    setAssetsFilter(param1: AssetsLibrary.ALAssetsFilter): void;
    /**
     * Returns the number of assets in the group that match the current filter.
     */
    numberOfAssets(): Swift.Int;
    /**
     * Invokes a given block using each of the assets in the group at specified indexes.
     * @paramLabel _
     */
    enumerateAssets(param1: AssetsLibrary.ALAssetsGroupEnumerationResultsBlock): void;
    /**
     * Invokes a given block using each of the assets in the group at specified indexes.
     * @paramLabel options
     * @paramLabel using
     */
    enumerateAssets(options: Foundation.NSEnumerationOptions, using: AssetsLibrary.ALAssetsGroupEnumerationResultsBlock): void;
    /**
     * Invokes a given block using each of the assets in the group at specified indexes.
     * @paramLabel at
     * @paramLabel options
     * @paramLabel using
     */
    enumerateAssets(at: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, using: AssetsLibrary.ALAssetsGroupEnumerationResultsBlock): void;
    /**
     * Indicates whether the application can edit the group.
     */
    isEditable: Swift.Bool
    /**
     * Adds an existing asset to the receiver.
     * @paramLabel _
     */
    add(param1: AssetsLibrary.ALAsset): Swift.Bool;
    constructor();
}