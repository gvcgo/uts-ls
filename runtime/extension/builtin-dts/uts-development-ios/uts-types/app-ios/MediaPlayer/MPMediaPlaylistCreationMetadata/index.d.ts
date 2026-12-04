import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A set of attributes used to describe a playlist when the playlist is first created.
 */
export class MPMediaPlaylistCreationMetadata extends ObjectiveC.NSObject{
    /**
     * Creates a new playlist metadata object with the designated name.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * The playlist's displayed name.
     */
    name: Swift.String
    /**
     * App defined display name for the playlist.
     */
    authorDisplayName: Swift.String
    /**
     * The descriptive text for the playlist.
     */
    descriptionText: Swift.String
}