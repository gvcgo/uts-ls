export * from "./Selection"
export * from "./AssetRepresentationMode"

import * as Photos from 'Photos';
import * as Swift from 'Swift';
import * as PhotosUI from 'PhotosUI';

export class PHPickerConfiguration{
    preferredAssetRepresentationMode: PhotosUI.PHPickerConfiguration.AssetRepresentationMode
    selection: PhotosUI.PHPickerConfiguration.Selection
    selectionLimit: Swift.Int
    filter: PhotosUI.PHPickerFilter
    preselectedAssetIdentifiers: Swift.String[]
    /**
     * @paramLabel photoLibrary
     */
    constructor(photoLibrary: Photos.PHPhotoLibrary);
    constructor();
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}