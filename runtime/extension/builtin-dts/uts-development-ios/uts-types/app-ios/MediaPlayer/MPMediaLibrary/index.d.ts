import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object that represents the state of synced media items on a device.
 */
export class MPMediaLibrary extends ObjectiveC.NSObject{
    static default(): MediaPlayer.MPMediaLibrary;
    /**
     * The calendar date on which the media library was last modified.
     */
    lastModifiedDate: Foundation.Date
    /**
     * Asks the media library to turn on notifications for whenever the library changes.
     */
    beginGeneratingLibraryChangeNotifications(): void;
    /**
     * Asks the media library to turn off notifications for whenever the library changes.
     */
    endGeneratingLibraryChangeNotifications(): void;
    /**
     * Returns whether the app can access the user's media library.
     */
    static authorizationStatus(): MediaPlayer.MPMediaLibraryAuthorizationStatus;
    /**
     * Displays a user interface so that the user can authorize whether your app may view the media library's contents. 
     * @paramLabel _
     */
    static requestAuthorization(param1: (param0: (MediaPlayer.MPMediaLibraryAuthorizationStatus))=> void): void;
    /**
     * Displays a user interface so that the user can authorize whether your app may view the media library's contents. 
     */
    static requestAuthorization(): MediaPlayer.MPMediaLibraryAuthorizationStatus;
    /**
     * Adds the designated item to the user's music library.
     * @paramLabel withProductID
     * @paramLabel completionHandler
     */
    addItem(withProductID: Swift.String, completionHandler: (param0: [MediaPlayer.MPMediaEntity[], Error])=> void): void;
    /**
     * Adds the designated item to the user's music library.
     * @paramLabel withProductID
     */
    addItem(withProductID: Swift.String): MediaPlayer.MPMediaEntity[];
    /**
     * Retrieves an app maintained existing playlist or creates a new playlist when no playlist exists.
     * @paramLabel with
     * @paramLabel creationMetadata
     * @paramLabel completionHandler
     */
    getPlaylist(_with: Foundation.UUID, creationMetadata: MediaPlayer.MPMediaPlaylistCreationMetadata, completionHandler: (param0: [MediaPlayer.MPMediaPlaylist, Error])=> void): void;
    /**
     * Retrieves an app maintained existing playlist or creates a new playlist when no playlist exists.
     * @paramLabel with
     * @paramLabel creationMetadata
     */
    getPlaylist(_with: Foundation.UUID, creationMetadata: MediaPlayer.MPMediaPlaylistCreationMetadata): MediaPlayer.MPMediaPlaylist;
    constructor();
}