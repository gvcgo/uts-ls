import * as Photos from 'Photos';

export interface PHPhotoLibraryChangeObserver<PHPhotoLibraryChangeObserver> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    photoLibraryDidChange<PHPhotoLibraryChangeObserver>(param1: Photos.PHChange): void;
}