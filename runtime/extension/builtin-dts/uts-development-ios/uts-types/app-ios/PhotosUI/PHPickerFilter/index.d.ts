import * as Swift from 'Swift';
import * as Photos from 'Photos';
import * as PhotosUI from 'PhotosUI';

export class PHPickerFilter{
    static images: PhotosUI.PHPickerFilter
    static videos: PhotosUI.PHPickerFilter
    static livePhotos: PhotosUI.PHPickerFilter
    static depthEffectPhotos: PhotosUI.PHPickerFilter
    static bursts: PhotosUI.PHPickerFilter
    static panoramas: PhotosUI.PHPickerFilter
    static screenshots: PhotosUI.PHPickerFilter
    static screenRecordings: PhotosUI.PHPickerFilter
    static slomoVideos: PhotosUI.PHPickerFilter
    static timelapseVideos: PhotosUI.PHPickerFilter
    static cinematicVideos: PhotosUI.PHPickerFilter
    /**
     * @paramLabel _
     */
    static playbackStyle(param1: Photos.PHAsset.PlaybackStyle): PhotosUI.PHPickerFilter;
    /**
     * @paramLabel of
     */
    static any(of: PhotosUI.PHPickerFilter[]): PhotosUI.PHPickerFilter;
    /**
     * @paramLabel of
     */
    static all(of: PhotosUI.PHPickerFilter[]): PhotosUI.PHPickerFilter;
    /**
     * @paramLabel _
     */
    static not(param1: PhotosUI.PHPickerFilter): PhotosUI.PHPickerFilter;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}