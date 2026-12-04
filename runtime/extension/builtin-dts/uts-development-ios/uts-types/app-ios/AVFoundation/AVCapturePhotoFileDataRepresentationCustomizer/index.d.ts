import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A protocol that defines the methods to implement to customize the packaging of photo data.
 */
export interface AVCapturePhotoFileDataRepresentationCustomizer<AVCapturePhotoFileDataRepresentationCustomizer> extends NSObjectProtocol{
    /**
     * A callback in which you can provide replacement metadata or direct 
 to strip existing metadata from the flattened file.
     * @paramLabel for
     */
    replacementMetadata<AVCapturePhotoFileDataRepresentationCustomizer>(_for: AVFoundation.AVCapturePhoto): ;
    /**
     * A callback in which you can provide a replacement embedded thumbnail image with compression settings, or strip the existing embedded thumbnail image from the flattened file.
     * @paramLabel withPhotoFormat
     * @paramLabel for
     */
    replacementEmbeddedThumbnailPixelBuffer<AVCapturePhotoFileDataRepresentationCustomizer>(withPhotoFormat: Swift.AutoreleasingUnsafeMutablePointer, _for: AVFoundation.AVCapturePhoto): Swift.Unmanaged<CoreVideo.CVBuffer>;
    /**
     * A callback in which you can provide replacement depth data or strip existing depth data from the file.
     * @paramLabel for
     */
    replacementDepthData<AVCapturePhotoFileDataRepresentationCustomizer>(_for: AVFoundation.AVCapturePhoto): AVFoundation.AVDepthData;
    /**
     * A callback in which you can provide a replacement portrait effects matte, or strip the existing portrait effects matte from the file.
     * @paramLabel for
     */
    replacementPortraitEffectsMatte<AVCapturePhotoFileDataRepresentationCustomizer>(_for: AVFoundation.AVCapturePhoto): AVFoundation.AVPortraitEffectsMatte;
    /**
     * Replaces or removes the semantic segmentation matte of the specified type from the flattened file data representation.
     * @paramLabel ofType
     * @paramLabel for
     */
    replacementSemanticSegmentationMatte<AVCapturePhotoFileDataRepresentationCustomizer>(ofType: AVFoundation.AVSemanticSegmentationMatte.MatteType, _for: AVFoundation.AVCapturePhoto): AVFoundation.AVSemanticSegmentationMatte;
    /**
     * Replaces the compression settings the system uses when writing Apple ProRAW data to a Linear DNG file.
     * @paramLabel for
     * @paramLabel defaultSettings
     * @paramLabel maximumBitDepth
     */
    replacementAppleProRAWCompressionSettings<AVCapturePhotoFileDataRepresentationCustomizer>(_for: AVFoundation.AVCapturePhoto, defaultSettings: , maximumBitDepth: Swift.Int): ;
}