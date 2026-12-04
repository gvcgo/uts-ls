import * as CoreGraphics from 'CoreGraphics';
import * as Photos from 'Photos';
import * as CoreMedia from 'CoreMedia';
import * as CoreImage from 'CoreImage';

export interface PHLivePhotoFrame<PHLivePhotoFrame>{
    image: CoreImage.CIImage
    time: CoreMedia.CMTime
    type: Photos.PHLivePhotoFrameType
    renderScale: CoreGraphics.CGFloat
}