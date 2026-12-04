import * as Photos from 'Photos';

export interface PHPhotoLibraryAvailabilityObserver<PHPhotoLibraryAvailabilityObserver> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    photoLibraryDidBecomeUnavailable<PHPhotoLibraryAvailabilityObserver>(param1: Photos.PHPhotoLibrary): void;
}