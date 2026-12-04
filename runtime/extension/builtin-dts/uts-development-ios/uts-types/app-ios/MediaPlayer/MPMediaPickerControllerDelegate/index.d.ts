import * as MediaPlayer from 'MediaPlayer';

/**
 * The protocol you implement so that a media item picker can respond to a user making media item selections.
 */
export interface MPMediaPickerControllerDelegate<MPMediaPickerControllerDelegate> extends NSObjectProtocol{
    /**
     * Called when a user has selected a set of media items.
     * @paramLabel _
     * @paramLabel didPickMediaItems
     */
    mediaPicker<MPMediaPickerControllerDelegate>(param1: MediaPlayer.MPMediaPickerController, didPickMediaItems: MediaPlayer.MPMediaItemCollection): void;
    /**
     * Called when a user dismisses a media item picker by tapping Cancel.
     * @paramLabel _
     */
    mediaPickerDidCancel<MPMediaPickerControllerDelegate>(param1: MediaPlayer.MPMediaPickerController): void;
}