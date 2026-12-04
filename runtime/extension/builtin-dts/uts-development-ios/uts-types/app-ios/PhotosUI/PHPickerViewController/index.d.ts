import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as PhotosUI from 'PhotosUI';
import * as Swift from 'Swift';

export class PHPickerViewController extends UIKit.UIViewController{
    /**
     * @paramLabel withIdentifiers
     */
    deselectAssets(withIdentifiers: Swift.String[]): void;
    /**
     * @paramLabel withIdentifier
     * @paramLabel afterAssetWithIdentifier
     */
    moveAsset(withIdentifier: Swift.String, afterAssetWithIdentifier: Swift.String): void;
    configuration: PhotosUI.PHPickerConfiguration
    delegate: PhotosUI.PHPickerViewControllerDelegate
    /**
     * @paramLabel configuration
     */
    constructor(configuration: PhotosUI.PHPickerConfiguration);
}