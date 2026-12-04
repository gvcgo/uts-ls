import * as PhotosUI from 'PhotosUI';

export interface PHPickerViewControllerDelegate<PHPickerViewControllerDelegate>{
    /**
     * @paramLabel _
     * @paramLabel didFinishPicking
     */
    picker<PHPickerViewControllerDelegate>(param1: PhotosUI.PHPickerViewController, didFinishPicking: PhotosUI.PHPickerResult[]): void;
}