import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INMediaSearch extends ObjectiveC.NSObject{
    mediaType: Intents.INMediaItemType
    sortOrder: Intents.INMediaSortOrder
    mediaName: Swift.String
    artistName: Swift.String
    albumName: Swift.String
    genreNames: Swift.String[]
    moodNames: Swift.String[]
    releaseDate: Intents.INDateComponentsRange
    reference: Intents.INMediaReference
    mediaIdentifier: Swift.String
    activityNames: Swift.String[]
    /**
     * @paramLabel mediaType
     * @paramLabel sortOrder
     * @paramLabel mediaName
     * @paramLabel artistName
     * @paramLabel albumName
     * @paramLabel genreNames
     * @paramLabel moodNames
     * @paramLabel releaseDate
     * @paramLabel reference
     * @paramLabel mediaIdentifier
     */
    constructor(mediaType: Intents.INMediaItemType, sortOrder: Intents.INMediaSortOrder, mediaName: Swift.String, artistName: Swift.String, albumName: Swift.String, genreNames: Swift.String[], moodNames: Swift.String[], releaseDate: Intents.INDateComponentsRange, reference: Intents.INMediaReference, mediaIdentifier: Swift.String);
}