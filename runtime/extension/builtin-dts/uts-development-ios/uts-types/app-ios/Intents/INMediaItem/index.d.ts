import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INMediaItem extends ObjectiveC.NSObject{
    /**
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel type
     * @paramLabel artwork
     * @paramLabel artist
     */
    constructor(identifier: Swift.String, title: Swift.String, type: Intents.INMediaItemType, artwork: Intents.INImage, artist: Swift.String);
    /**
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel type
     * @paramLabel artwork
     */
    constructor(identifier: Swift.String, title: Swift.String, type: Intents.INMediaItemType, artwork: Intents.INImage);
    identifier: Swift.String
    title: Swift.String
    type: Intents.INMediaItemType
    artwork: Intents.INImage
    artist: Swift.String
}