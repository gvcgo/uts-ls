import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAddMediaIntent extends Intents.INIntent{
    /**
     * @paramLabel mediaItems
     * @paramLabel mediaSearch
     * @paramLabel mediaDestination
     */
    constructor(mediaItems: Intents.INMediaItem[], mediaSearch: Intents.INMediaSearch, mediaDestination: Intents.INMediaDestination);
    mediaItems: Intents.INMediaItem[]
    mediaSearch: Intents.INMediaSearch
    mediaDestination: Intents.INMediaDestination
    constructor();
}