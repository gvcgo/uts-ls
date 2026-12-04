import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INUpdateMediaAffinityIntent extends Intents.INIntent{
    /**
     * @paramLabel mediaItems
     * @paramLabel mediaSearch
     * @paramLabel affinityType
     */
    constructor(mediaItems: Intents.INMediaItem[], mediaSearch: Intents.INMediaSearch, affinityType: Intents.INMediaAffinityType);
    mediaItems: Intents.INMediaItem[]
    mediaSearch: Intents.INMediaSearch
    affinityType: Intents.INMediaAffinityType
    constructor();
}