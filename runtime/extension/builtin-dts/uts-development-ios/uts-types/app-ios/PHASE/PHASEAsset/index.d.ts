export * from "./AssetType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * A base class that adds a name to framework assets.
 */
export class PHASEAsset extends ObjectiveC.NSObject{
    /**
     * A unique name for the asset.
     */
    identifier: Swift.String
}