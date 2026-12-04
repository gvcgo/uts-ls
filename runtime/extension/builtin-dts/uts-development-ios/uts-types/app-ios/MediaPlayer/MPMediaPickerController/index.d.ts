import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A specialized view controller that provides a graphical interface for selecting media items.
 */
export class MPMediaPickerController extends UIKit.UIViewController{
    /**
     * Initializes a media item picker for specified media types.
     * @paramLabel mediaTypes
     */
    constructor(mediaTypes: MediaPlayer.MPMediaType);
    /**
     * The media types that media item picker presents.
     */
    mediaTypes: MediaPlayer.MPMediaType
    /**
     * The delegate for a media item picker.
     */
    delegate: MediaPlayer.MPMediaPickerControllerDelegate
    /**
     * A Boolean value specifying the default selection behavior for a media item picker.
     */
    allowsPickingMultipleItems: Swift.Bool
    /**
     * A Boolean value specifying whether to display iCloud Media Library items for a media picker.
     */
    showsCloudItems: Swift.Bool
    /**
     * A Boolean value specifying if protect assets are displayed.
     */
    showsItemsWithProtectedAssets: Swift.Bool
    /**
     * A prompt, for the user, that appears above the navigation bar buttons.
     */
    prompt: Swift.String
    /**
     * Initializes a media item picker for specified media types.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a media item picker for specified media types.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a media item picker for specified media types.
     */
    constructor();
}