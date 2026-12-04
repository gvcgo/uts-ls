import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';
import * as Photos from 'Photos';

export class PHContentEditingInput extends ObjectiveC.NSObject{
    mediaType: Photos.PHAssetMediaType
    mediaSubtypes: Photos.PHAssetMediaSubtype
    creationDate: Foundation.Date
    location: CoreLocation.CLLocation
    uniformTypeIdentifier: Swift.String
    playbackStyle: Photos.PHAsset.PlaybackStyle
    adjustmentData: Photos.PHAdjustmentData
    fullSizeImageURL: Foundation.URL
    fullSizeImageOrientation: Swift.Int32
    avAsset: AVFoundation.AVAsset
    audiovisualAsset: AVFoundation.AVAsset
    livePhoto: Photos.PHLivePhoto
    constructor();
}