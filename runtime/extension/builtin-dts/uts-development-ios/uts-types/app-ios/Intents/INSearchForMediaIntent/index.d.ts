import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSearchForMediaIntent extends Intents.INIntent{
    /**
     * @paramLabel mediaItems
     * @paramLabel mediaSearch
     */
    constructor(mediaItems: Intents.INMediaItem[], mediaSearch: Intents.INMediaSearch);
    mediaItems: Intents.INMediaItem[]
    mediaSearch: Intents.INMediaSearch
    constructor();
}