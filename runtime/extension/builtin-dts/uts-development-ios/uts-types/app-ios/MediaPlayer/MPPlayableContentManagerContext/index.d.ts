import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An object representing the current state of the playable endpoint.
 */
export class MPPlayableContentManagerContext extends ObjectiveC.NSObject{
    /**
     * Returns the number of content items that are displayed when content limiting is enforced.
     */
    enforcedContentItemsCount: Swift.Int
    /**
     * The maximum depth of the navigation hierarchy allowed by the content server.
     */
    enforcedContentTreeDepth: Swift.Int
    /**
     * A Boolean value indicating whether contents limits are enforced by the content server.
     */
    contentLimitsEnforced: Swift.Bool
    /**
     * A Boolean value indicating whether contents limits are enabled by the content server.
     */
    contentLimitsEnabled: Swift.Bool
    /**
     * Returns a Boolean value representing whether the content server is available.
     */
    endpointAvailable: Swift.Bool
    constructor();
}