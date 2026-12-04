import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMFormatDescription{
    export namespace Extensions{
        export class Key{
            rawValue: CoreFoundation.CFString
            /**
             * @paramLabel rawValue
             */
            constructor(rawValue: CoreFoundation.CFString);
            static originalCompressionSettings: CoreMedia.CMFormatDescription.Extensions.Key
            static sampleDescriptionExtensionAtoms: CoreMedia.CMFormatDescription.Extensions.Key
            static verbatimSampleDescription: CoreMedia.CMFormatDescription.Extensions.Key
            static verbatimISOSampleEntry: CoreMedia.CMFormatDescription.Extensions.Key
            static formatName: CoreMedia.CMFormatDescription.Extensions.Key
            static depth: CoreMedia.CMFormatDescription.Extensions.Key
            static cleanAperture: CoreMedia.CMFormatDescription.Extensions.Key
            static fieldCount: CoreMedia.CMFormatDescription.Extensions.Key
            static fieldDetail: CoreMedia.CMFormatDescription.Extensions.Key
            static pixelAspectRatio: CoreMedia.CMFormatDescription.Extensions.Key
            static colorPrimaries: CoreMedia.CMFormatDescription.Extensions.Key
            static transferFunction: CoreMedia.CMFormatDescription.Extensions.Key
            static gammaLevel: CoreMedia.CMFormatDescription.Extensions.Key
            static yCbCrMatrix: CoreMedia.CMFormatDescription.Extensions.Key
            static fullRangeVideo: CoreMedia.CMFormatDescription.Extensions.Key
            static iccProfile: CoreMedia.CMFormatDescription.Extensions.Key
            static bytesPerRow: CoreMedia.CMFormatDescription.Extensions.Key
            static chromaLocationTopField: CoreMedia.CMFormatDescription.Extensions.Key
            static chromaLocationBottomField: CoreMedia.CMFormatDescription.Extensions.Key
            static conformsToMPEG2VideoProfile: CoreMedia.CMFormatDescription.Extensions.Key
            static temporalQuality: CoreMedia.CMFormatDescription.Extensions.Key
            static spatialQuality: CoreMedia.CMFormatDescription.Extensions.Key
            static version: CoreMedia.CMFormatDescription.Extensions.Key
            static revisionLevel: CoreMedia.CMFormatDescription.Extensions.Key
            static vendor: CoreMedia.CMFormatDescription.Extensions.Key
            static masteringDisplayColorVolume: CoreMedia.CMFormatDescription.Extensions.Key
            static contentLightLevelInfo: CoreMedia.CMFormatDescription.Extensions.Key
            static alternativeTransferCharacteristics: CoreMedia.CMFormatDescription.Extensions.Key
            static auxiliaryTypeInfo: CoreMedia.CMFormatDescription.Extensions.Key
            static alphaChannelMode: CoreMedia.CMFormatDescription.Extensions.Key
            static containsAlphaChannel: CoreMedia.CMFormatDescription.Extensions.Key
            static displayFlags: CoreMedia.CMFormatDescription.Extensions.Key
            static backgroundColor: CoreMedia.CMFormatDescription.Extensions.Key
            static defaultTextBox: CoreMedia.CMFormatDescription.Extensions.Key
            static defaultStyle: CoreMedia.CMFormatDescription.Extensions.Key
            static horizontalJustification: CoreMedia.CMFormatDescription.Extensions.Key
            static verticalJustification: CoreMedia.CMFormatDescription.Extensions.Key
            static fontTable: CoreMedia.CMFormatDescription.Extensions.Key
            static textJustification: CoreMedia.CMFormatDescription.Extensions.Key
            static defaultFontName: CoreMedia.CMFormatDescription.Extensions.Key
            static sourceReferenceName: CoreMedia.CMFormatDescription.Extensions.Key
            static metadataKeyTable: CoreMedia.CMFormatDescription.Extensions.Key
            static ambientViewingEnvironment: CoreMedia.CMFormatDescription.Extensions.Key
            static bitsPerComponent: CoreMedia.CMFormatDescription.Extensions.Key
        }
    }
}