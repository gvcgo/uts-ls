import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

export class AVPartialAsyncProperty<Root> extends AVFoundation.AVAnyAsyncProperty{
    /**
     * A description of the object.
     */
    description: Swift.String
    /**
     * A dictionary of additional attributes for the item.
     */
    static extraAttributes: AVFoundation.AVAsyncProperty<Root>
    /**
     * The value of the metadata item.
     */
    static value: AVFoundation.AVAsyncProperty<Root>
    /**
     * The value of the metadata item as a string.
     */
    static stringValue: AVFoundation.AVAsyncProperty<Root>
    /**
     * The value of the metadata item as a number.
     */
    static numberValue: AVFoundation.AVAsyncProperty<Root>
    /**
     * The value of the metadata item as a date.
     */
    static dateValue: AVFoundation.AVAsyncProperty<Root>
    /**
     * The value of the metadata item as a data value.
     */
    static dataValue: AVFoundation.AVAsyncProperty<Root>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
    /**
     * A time value that represents the duration of the asset.
     */
    static duration: AVFoundation.AVAsyncProperty<Root, CoreMedia.CMTime>
    /**
     * The asset’s rate preference for playing its media.
     */
    static preferredRate: AVFoundation.AVAsyncProperty<Root, Swift.Float>
    /**
     * The track’s volume preference for playing its audible media.
     */
    static preferredVolume: AVFoundation.AVAsyncProperty<Root, Swift.Float>
    /**
     * The track’s transform preference to apply to its visual content during presentation or processing.
     */
    static preferredTransform: AVFoundation.AVAsyncProperty<Root, CoreFoundation.CGAffineTransform>
    /**
     * A time value that indicates how closely playback follows the latest live stream content.
     */
    static minimumTimeOffsetFromLive: AVFoundation.AVAsyncProperty<Root, CoreMedia.CMTime>
    /**
     * A Boolean value that indicates whether the asset provides precise duration and timing.
     */
    static providesPreciseDurationAndTiming: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
    /**
     * The track groups an asset contains.
     */
    static trackGroups: AVFoundation.AVAsyncProperty<Root>
    /**
     * A metadata item that indicates the creation date of an asset.
     */
    static creationDate: AVFoundation.AVAsyncProperty<Root>
    /**
     * The lyrics of the asset in a language suitable for the current locale.
     */
    static lyrics: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of metadata items for all common metadata keys that have a value.
     */
    static commonMetadata: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of metadata items for all metadata identifiers that have a value.
     */
    static metadata: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of metadata formats available for the track.
     */
    static availableMetadataFormats: AVFoundation.AVAsyncProperty<Root>
    /**
     * The locales of an asset’s chapter metadata.
     */
    static availableChapterLocales: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of variants that an asset contains.
     */
    static variants: AVFoundation.AVAsyncProperty<Root>
    /**
     * The media characteristics that provide media selection options.
     */
    static availableMediaCharacteristicsWithMediaSelectionOptions: AVFoundation.AVAsyncProperty<Root>
    /**
     * The default media selections for the media selection groups of an asset.
     */
    static preferredMediaSelection: AVFoundation.AVAsyncProperty<Root, AVFoundation.AVMediaSelection>
    /**
     * The available media selections for an asset.
     */
    static allMediaSelections: AVFoundation.AVAsyncProperty<Root>
    /**
     * A Boolean value that indicates whether the asset contains protected content.
     */
    static hasProtectedContent: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether you can extend the asset by fragments.
     */
    static canContainFragments: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether at least one movie fragment extends the asset.
     */
    static containsFragments: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A hint to the total duration of fragments that currently exist or may exist in the future.
     */
    static overallDurationHint: AVFoundation.AVAsyncProperty<Root, CoreMedia.CMTime>
    /**
     * A Boolean value that indicates whether the track is playable in the current environment.
     */
    static isPlayable: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether you can export an asset using an export session.
     */
    static isExportable: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether you can extract the asset’s media data using an asset reader.
     */
    static isReadable: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether you can use the asset in a media composition.
     */
    static isComposable: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether you can write the asset to the Saved Photos album.
     */
    static isCompatibleWithSavedPhotosAlbum: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether the asset is compatible with AirPlay Video.
     */
    static isCompatibleWithAirPlayVideo: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
    /**
     * The format descriptions of the media samples that a track references.
     */
    static formatDescriptions: AVFoundation.AVAsyncProperty<Root>
    /**
     * A Boolean value that indicates whether the track is playable in the current environment.
     */
    static isPlayable: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether the track is decodable in the current environment.
     */
    static isDecodable: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether the track’s container enables it.
     */
    static isEnabled: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * A Boolean value that indicates whether the track references sample data only within its container file.
     */
    static isSelfContained: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * The total number of bytes of sample data the track requires.
     */
    static totalSampleDataLength: AVFoundation.AVAsyncProperty<Root, Swift.Int64>
    /**
     * The media characteristics for the track.
     */
    static mediaCharacteristics: AVFoundation.AVAsyncProperty<Root>
    /**
     * The time range of the track within the overall timeline of the asset.
     */
    static timeRange: AVFoundation.AVAsyncProperty<Root, CoreMedia.CMTimeRange>
    /**
     * The natural time scale of the media that a track references.
     */
    static naturalTimeScale: AVFoundation.AVAsyncProperty<Root, Swift.Int32>
    /**
     * The estimated data rate, in bits per second, of the media that the track references.
     */
    static estimatedDataRate: AVFoundation.AVAsyncProperty<Root, Swift.Float>
    /**
     * The language code of the track.
     */
    static languageCode: AVFoundation.AVAsyncProperty<Root>
    /**
     * The language tag of the track.
     */
    static extendedLanguageTag: AVFoundation.AVAsyncProperty<Root>
    /**
     * The natural dimensions of the media data that the track references.
     */
    static naturalSize: AVFoundation.AVAsyncProperty<Root, CoreFoundation.CGSize>
    /**
     * The track’s transform preference to apply to its visual content during presentation or processing.
     */
    static preferredTransform: AVFoundation.AVAsyncProperty<Root, CoreFoundation.CGAffineTransform>
    /**
     * The track’s volume preference for playing its audible media.
     */
    static preferredVolume: AVFoundation.AVAsyncProperty<Root, Swift.Float>
    /**
     * A Boolean value that indicates whether the track has sample dependencies.
     */
    static hasAudioSampleDependencies: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * The frame rate of the track, in frames per second.
     */
    static nominalFrameRate: AVFoundation.AVAsyncProperty<Root, Swift.Float>
    /**
     * The minimum duration of the track’s frames.
     */
    static minFrameDuration: AVFoundation.AVAsyncProperty<Root, CoreMedia.CMTime>
    /**
     * A Boolean value that indicates whether samples in the track may have different presentation and decode timestamps.
     */
    static requiresFrameReordering: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * The time mappings from the track’s media samples to its timeline.
     */
    static segments: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of metadata items for all common metadata keys that have a value.
     */
    static commonMetadata: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of metadata items for all metadata identifiers that have a value.
     */
    static metadata: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of metadata formats available for the track.
     */
    static availableMetadataFormats: AVFoundation.AVAsyncProperty<Root>
    /**
     * An array of association types that the track uses to associate with other tracks.
     */
    static availableTrackAssociationTypes: AVFoundation.AVAsyncProperty<Root>
    /**
     * A Boolean value that indicates whether the track can provide instances of sample cursors to traverse its media samples and discover information.
     */
    static canProvideSampleCursors: AVFoundation.AVAsyncProperty<Root, Swift.Bool>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
    /**
     * The tracks an asset contains.
     */
    static tracks: AVFoundation.AVAsyncProperty<Root>
}