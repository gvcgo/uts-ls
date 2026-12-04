import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Photos from 'Photos';
import * as Foundation from 'Foundation';

export class PHAssetChangeRequest extends Photos.PHChangeRequest{
    /**
     * @paramLabel atFileURL
     */
    static creationRequestForAssetFromImage(atFileURL: Foundation.URL): PHAssetChangeRequest;
    /**
     * @paramLabel atFileURL
     */
    static creationRequestForAssetFromVideo(atFileURL: Foundation.URL): PHAssetChangeRequest;
    placeholderForCreatedAsset: Photos.PHObjectPlaceholder
    /**
     * @paramLabel _
     */
    static deleteAssets(param1: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel for
     */
    constructor(_for: Photos.PHAsset);
    creationDate: Foundation.Date
    location: CoreLocation.CLLocation
    isFavorite: Swift.Bool
    isHidden: Swift.Bool
    contentEditingOutput: Photos.PHContentEditingOutput
    revertAssetContentToOriginal(): void;
    constructor();
}