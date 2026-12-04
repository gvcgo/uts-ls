export * from "./TimeCode"
export * from "./ParameterSetCollection"
export * from "./EqualityMask"
export * from "./MediaSubType"
export * from "./MediaType"
export * from "./Error"
export * from "./Extensions"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreVideo from 'CoreVideo';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudio from 'CoreAudio';
import * as Foundation from 'Foundation';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * An object that describes a media format descriptor.
 */
export class CMFormatDescription{
    /**
     * A type identifier that corresponds to a description object.
     */
    static typeID: Swift.UInt
    /**
     * Evaluates equality for the parts of two audio format descriptions, ignoring the extensions you specify.
     * @paramLabel _
     * @paramLabel extensionKeysToIgnore
     * @paramLabel sampleDescriptionExtensionAtomKeysToIgnore
     */
    equalTo(param1: CoreMedia.CMFormatDescription, extensionKeysToIgnore: CoreMedia.CMFormatDescription.Extensions.Key[], sampleDescriptionExtensionAtomKeysToIgnore: Swift.String[]): Swift.Bool;
    /**
     * The media type.
     */
    mediaType: CoreMedia.CMFormatDescription.MediaType
    /**
     * The media subtype.
     */
    mediaSubType: CoreMedia.CMFormatDescription.MediaSubType
    /**
     * A dictionary that contains all of the extensions.
     */
    extensions: CoreMedia.CMFormatDescription.Extensions
    /**
     * The audio stream description.
     */
    audioStreamBasicDescription: CoreAudioTypes.AudioStreamBasicDescription
    /**
     * @paramLabel _
     */
    withMagicCookie<R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
    /**
     * A copy of the magic cookie, if any.
     */
    magicCookie: Foundation.Data
    /**
     * The audio channel layout.
     */
    audioChannelLayout: CoreAudio.ManagedAudioChannelLayout
    /**
     * The audio format list items that describe the audio formats.
     */
    audioFormatList: CoreAudioTypes.AudioFormatListItem[]
    /**
     * The audio format list item the system validates.
     */
    richestDecodableFormat: CoreAudioTypes.AudioFormatListItem
    /**
     * The most compatible audio format list item.
     */
    mostCompatibleFormat: CoreAudioTypes.AudioFormatListItem
    /**
     * Evaluates equality for the parts of two audio format descriptions, ignoring the extensions you specify.
     * @paramLabel _
     * @paramLabel equalityMask
     */
    equalTo(param1: CoreMedia.CMFormatDescription, equalityMask: CoreMedia.CMFormatDescription.EqualityMask): [Swift.Bool, CoreMedia.CMFormatDescription.EqualityMask];
    /**
     * The size, in bytes, of the unit length field in an AVC or HEVC video sample or parameter set sample.
     */
    nalUnitHeaderLength: Swift.Int
    /**
     * The parameter sets that an H.264 or HEVC format contains.
     */
    parameterSets: CoreMedia.CMFormatDescription.ParameterSetCollection
    /**
     * The encoded pixels not including the pixel aspect ratio or clean aperture tags.
     */
    dimensions: CoreMedia.CMVideoDimensions
    /**
     * Returns the dimensions to take the pixel aspect ratio or clean aperture into account.
     * @paramLabel usePixelAspectRatio
     * @paramLabel useCleanAperture
     */
    presentationDimensions(usePixelAspectRatio: Swift.Bool, useCleanAperture: Swift.Bool): CoreFoundation.CGSize;
    /**
     * Returns the clean aperture.
     * @paramLabel originIsAtTopLeft
     */
    cleanAperture(originIsAtTopLeft: Swift.Bool): CoreFoundation.CGRect;
    /**
     * A constant that represents keys you use with video format description extensions and image buffers.
     */
    static extensionKeysCommonWithImageBuffers: CoreMedia.CMFormatDescription.Extensions.Key[]
    /**
     * Returns a Boolean value that indicates whether the format description matches an image buffer.
     * @paramLabel _
     */
    matchesImageBuffer(param1: CoreVideo.CVBuffer): Swift.Bool;
    /**
     * Returns the display mode flags for the text media.
     */
    displayFlags(): CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags;
    /**
     * Returns the horizontal and vertical justification.
     */
    justification(): [CoreMedia.CMFormatDescription.Extensions.Value.TextJustification, CoreMedia.CMFormatDescription.Extensions.Value.TextJustification];
    /**
     * Returns the default text box.
     * @paramLabel originIsAtTopLeft
     * @paramLabel heightOfTextTrack
     */
    defaultTextBox(originIsAtTopLeft: Swift.Bool, heightOfTextTrack: CoreGraphics.CGFloat): CoreFoundation.CGRect;
    /**
     * Returns the default text style.
     */
    defaultStyle(): [Swift.Int, Swift.Bool, Swift.Bool, Swift.Bool, CoreGraphics.CGFloat, CoreGraphics.CGFloat[]];
    /**
     * Returns the font name for the local font identifier.
     * @paramLabel localFontID
     */
    fontName(localFontID: Swift.Int): Swift.String;
    /**
     * The duration of each frame.
     */
    frameDuration: CoreMedia.CMTime
    /**
     * The frames per second for the time code, or the frame per tick for counter mode.
     */
    frameQuanta: Swift.UInt32
    /**
     * The flags for the available time codes.
     */
    timeCodeFlags: CoreMedia.CMFormatDescription.TimeCode.Flag
    /**
     * Returns the metadata for the local identifier you specify.
     * @paramLabel _
     */
    keyWithLocalID(param1: Swift.UInt32): ;
    /**
     * An array of metadata identifiers.
     */
    identifiers: Swift.String[]
}