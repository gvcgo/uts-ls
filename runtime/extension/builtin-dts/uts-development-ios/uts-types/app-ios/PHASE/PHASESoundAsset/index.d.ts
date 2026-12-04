import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';
import * as Foundation from 'Foundation';

/**
 * A sound resource stored in the asset registry.
 */
export class PHASESoundAsset extends PHASE.PHASEAsset{
    /**
     * The URL of the sound asset.
     */
    url: Foundation.URL
    /**
     * A storage buffer for the sound asset.
     */
    data: Foundation.Data
    /**
     * The type of sound asset.
     */
    type: PHASE.PHASEAsset.AssetType
}