import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines a metadata key.
 */
export class AVMetadataKey{
    /**
     * Creates a metadata key with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a metadata key with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key that represents the title of the media.
     */
    static commonKeyTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the creator.
     */
    static commonKeyCreator: AVFoundation.AVMetadataKey
    /**
     * A key that represents the subject information for the media.
     */
    static commonKeySubject: AVFoundation.AVMetadataKey
    /**
     * A key that represents the description of the media.
     */
    static commonKeyDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the publisher.
     */
    static commonKeyPublisher: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the contributor.
     */
    static commonKeyContributor: AVFoundation.AVMetadataKey
    /**
     * A key that represents the date of the original recording.
     */
    static commonKeyCreationDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the last modification date of the media.
     */
    static commonKeyLastModifiedDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the media type.
     */
    static commonKeyType: AVFoundation.AVMetadataKey
    /**
     * A key that represents the file format of the media content.
     */
    static commonKeyFormat: AVFoundation.AVMetadataKey
    /**
     * A key that represents the ID for the media.
     */
    static commonKeyIdentifier: AVFoundation.AVMetadataKey
    /**
     * A key that represents the source information for the media.
     */
    static commonKeySource: AVFoundation.AVMetadataKey
    /**
     * A key that represents the language of the text or lyrics spoken or sung in the audio.
     */
    static commonKeyLanguage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the relation information for the media.
     */
    static commonKeyRelation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the location information for the media.
     */
    static commonKeyLocation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the copyright statement.
     */
    static commonKeyCopyrights: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the album.
     */
    static commonKeyAlbumName: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the author.
     */
    static commonKeyAuthor: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the artist.
     */
    static commonKeyArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents an image relating to the album.
     */
    static commonKeyArtwork: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the camera maker.
     */
    static commonKeyMake: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the camera model.
     */
    static commonKeyModel: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the software used to create the media.
     */
    static commonKeySoftware: AVFoundation.AVMetadataKey
    /**
     * A key that represents the accessibility description for the media.
     */
    static commonKeyAccessibilityDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the album or collection in QuickTime.
     */
    static quickTimeUserDataKeyAlbum: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the arranger of the movie file content.
     */
    static quickTimeUserDataKeyArranger: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the artist of the movie file content.
     */
    static quickTimeUserDataKeyArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the author of the movie file content.
     */
    static quickTimeUserDataKeyAuthor: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the chapter.
     */
    static quickTimeUserDataKeyChapter: AVFoundation.AVMetadataKey
    /**
     * A key that represents a comment regarding the movie file content.
     */
    static quickTimeUserDataKeyComment: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the composer of the movie file content.
     */
    static quickTimeUserDataKeyComposer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the copyright statement in QuickTime.
     */
    static quickTimeUserDataKeyCopyright: AVFoundation.AVMetadataKey
    /**
     * A key that represents the creation date of the movie file content.
     */
    static quickTimeUserDataKeyCreationDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the description of the movie file content.
     */
    static quickTimeUserDataKeyDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the director of the movie file content.
     */
    static quickTimeUserDataKeyDirector: AVFoundation.AVMetadataKey
    /**
     * A key that represents the disclaimer regarding the movie file content.
     */
    static quickTimeUserDataKeyDisclaimer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the person or organization responsible for encoding the movie file content.
     */
    static quickTimeUserDataKeyEncodedBy: AVFoundation.AVMetadataKey
    /**
     * A key that represents the full name of the movie file content.
     */
    static quickTimeUserDataKeyFullName: AVFoundation.AVMetadataKey
    /**
     * A key that represents the genre or genres to which the movie content conforms.
     */
    static quickTimeUserDataKeyGenre: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the host computer.
     */
    static quickTimeUserDataKeyHostComputer: AVFoundation.AVMetadataKey
    /**
     * A key that represents general information about the movie file content.
     */
    static quickTimeUserDataKeyInformation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the keywords for the movie file content.
     */
    static quickTimeUserDataKeyKeywords: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the camera maker.
     */
    static quickTimeUserDataKeyMake: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the camera model.
     */
    static quickTimeUserDataKeyModel: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the original artist of the movie file content.
     */
    static quickTimeUserDataKeyOriginalArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the original format of the movie file content.
     */
    static quickTimeUserDataKeyOriginalFormat: AVFoundation.AVMetadataKey
    /**
     * A key that represents the original source of the movie file content.
     */
    static quickTimeUserDataKeyOriginalSource: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the performers in the movie file content.
     */
    static quickTimeUserDataKeyPerformers: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the producer of the movie file content.
     */
    static quickTimeUserDataKeyProducer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the publisher of the movie file content.
     */
    static quickTimeUserDataKeyPublisher: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the product.
     */
    static quickTimeUserDataKeyProduct: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of software used to create the movie file content.
     */
    static quickTimeUserDataKeySoftware: AVFoundation.AVMetadataKey
    /**
     * A key that represents the special hardware and software requirements for playback.
     */
    static quickTimeUserDataKeySpecialPlaybackRequirements: AVFoundation.AVMetadataKey
    /**
     * A key that represents a track in the movie file content.
     */
    static quickTimeUserDataKeyTrack: AVFoundation.AVMetadataKey
    /**
     * A key that represents the warning text for the movie file content.
     */
    static quickTimeUserDataKeyWarning: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the writer of the movie file content.
     */
    static quickTimeUserDataKeyWriter: AVFoundation.AVMetadataKey
    /**
     * A key that represents the webpage for the movie file content.
     */
    static quickTimeUserDataKeyURLLink: AVFoundation.AVMetadataKey
    /**
     * A key that represents the geographic point location by coordinates as defined in ISO 6709:2008.
     */
    static quickTimeUserDataKeyLocationISO6709: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of a track in the movie file content.
     */
    static quickTimeUserDataKeyTrackName: AVFoundation.AVMetadataKey
    /**
     * A key that represents the credits of movie source content.
     */
    static quickTimeUserDataKeyCredits: AVFoundation.AVMetadataKey
    /**
     * A key that represents the phonogram rights statement.
     */
    static quickTimeUserDataKeyPhonogramRights: AVFoundation.AVMetadataKey
    /**
     * A key that represents the tagged characteristic.
     */
    static quickTimeUserDataKeyTaggedCharacteristic: AVFoundation.AVMetadataKey
    /**
     * A key that represents the accessibility description for the movie file content.
     */
    static quickTimeUserDataKeyAccessibilityDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the copyright statement.
     */
    static isoUserDataKeyCopyright: AVFoundation.AVMetadataKey
    /**
     * A key that represents the tagged media characteristic used for identifying accessibility features.
     */
    static isoUserDataKeyTaggedCharacteristic: AVFoundation.AVMetadataKey
    /**
     * A key that represents the date for the media content.
     */
    static isoUserDataKeyDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the accessibility description for the media content.
     */
    static isoUserDataKeyAccessibilityDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the copyright statement.
     */
    static metadata3GPUserDataKeyCopyright: AVFoundation.AVMetadataKey
    /**
     * A key that represents the author of the media.
     */
    static metadata3GPUserDataKeyAuthor: AVFoundation.AVMetadataKey
    /**
     * A key that represents information about the performer.
     */
    static metadata3GPUserDataKeyPerformer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the genre of the media.
     */
    static metadata3GPUserDataKeyGenre: AVFoundation.AVMetadataKey
    /**
     * A key that represents the recording year for the media.
     */
    static metadata3GPUserDataKeyRecordingYear: AVFoundation.AVMetadataKey
    /**
     * A key that represents the location information for the media.
     */
    static metadata3GPUserDataKeyLocation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the title for the media.
     */
    static metadata3GPUserDataKeyTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the description for the media.
     */
    static metadata3GPUserDataKeyDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the collection name for the media.
     */
    static metadata3GPUserDataKeyCollection: AVFoundation.AVMetadataKey
    /**
     * A key that represents the user rating.
     */
    static metadata3GPUserDataKeyUserRating: AVFoundation.AVMetadataKey
    /**
     * A key that represents the media thumbnail.
     */
    static metadata3GPUserDataKeyThumbnail: AVFoundation.AVMetadataKey
    /**
     * A key that represents the text for the album and track titles.
     */
    static metadata3GPUserDataKeyAlbumAndTrack: AVFoundation.AVMetadataKey
    /**
     * A key that represents the list of keywords for the media.
     */
    static metadata3GPUserDataKeyKeywordList: AVFoundation.AVMetadataKey
    /**
     * A key that represents the classification of the media content.
     */
    static metadata3GPUserDataKeyMediaClassification: AVFoundation.AVMetadataKey
    /**
     * A key that represents the rating of the media content.
     */
    static metadata3GPUserDataKeyMediaRating: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the author of the movie file content.
     */
    static quickTimeMetadataKeyAuthor: AVFoundation.AVMetadataKey
    /**
     * A key that represents a comment regarding the movie file content.
     */
    static quickTimeMetadataKeyComment: AVFoundation.AVMetadataKey
    /**
     * A key that represents the copyright statement for the movie file content.
     */
    static quickTimeMetadataKeyCopyright: AVFoundation.AVMetadataKey
    /**
     * A key that represents the creation date of the movie file content.
     */
    static quickTimeMetadataKeyCreationDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the director of the movie file content.
     */
    static quickTimeMetadataKeyDirector: AVFoundation.AVMetadataKey
    /**
     * A key that represents the display name of the movie file content.
     */
    static quickTimeMetadataKeyDisplayName: AVFoundation.AVMetadataKey
    /**
     * A key that represents general information about the movie file content.
     */
    static quickTimeMetadataKeyInformation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the keywords for the movie file content.
     */
    static quickTimeMetadataKeyKeywords: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the producer of the movie file content.
     */
    static quickTimeMetadataKeyProducer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the publisher of the movie file content.
     */
    static quickTimeMetadataKeyPublisher: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the album or collection in QuickTime.
     */
    static quickTimeMetadataKeyAlbum: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the artist of the movie file content.
     */
    static quickTimeMetadataKeyArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents an image relating to the movie file content.
     */
    static quickTimeMetadataKeyArtwork: AVFoundation.AVMetadataKey
    /**
     * A key that represents the description of the movie file content.
     */
    static quickTimeMetadataKeyDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of software used to create the movie file content.
     */
    static quickTimeMetadataKeySoftware: AVFoundation.AVMetadataKey
    /**
     * A key that represents the recording year of the movie file content.
     */
    static quickTimeMetadataKeyYear: AVFoundation.AVMetadataKey
    /**
     * A key that represents the genre or genres to which the movie content conforms.
     */
    static quickTimeMetadataKeyGenre: AVFoundation.AVMetadataKey
    /**
     * A key that represents iXML information for the movie file content.
     */
    static quickTimeMetadataKeyiXML: AVFoundation.AVMetadataKey
    /**
     * A key that represents the geographic point location by coordinates as defined in ISO 6709:2008.
     */
    static quickTimeMetadataKeyLocationISO6709: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the camera maker.
     */
    static quickTimeMetadataKeyMake: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the camera model.
     */
    static quickTimeMetadataKeyModel: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the arranger of the movie file content.
     */
    static quickTimeMetadataKeyArranger: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the person or organization responsible for encoding the movie file content.
     */
    static quickTimeMetadataKeyEncodedBy: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the original artist of the movie file content.
     */
    static quickTimeMetadataKeyOriginalArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the performer in the movie file content.
     */
    static quickTimeMetadataKeyPerformer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the composer of the movie file content.
     */
    static quickTimeMetadataKeyComposer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the credits of the movie source content.
     */
    static quickTimeMetadataKeyCredits: AVFoundation.AVMetadataKey
    /**
     * A key that represents the phonogram rights statement.
     */
    static quickTimeMetadataKeyPhonogramRights: AVFoundation.AVMetadataKey
    /**
     * A key that represents the camera identifier in QuickTime.
     */
    static quickTimeMetadataKeyCameraIdentifier: AVFoundation.AVMetadataKey
    /**
     * A key that represents the camera frame readout time in QuickTime.
     */
    static quickTimeMetadataKeyCameraFrameReadoutTime: AVFoundation.AVMetadataKey
    /**
     * A key that represents the title of the movie file content.
     */
    static quickTimeMetadataKeyTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents a name that indicates a user-defined collection.
     */
    static quickTimeMetadataKeyCollectionUser: AVFoundation.AVMetadataKey
    /**
     * A key that represents the rating or relative value of the movie.
     */
    static quickTimeMetadataKeyRatingUser: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the location.
     */
    static quickTimeMetadataKeyLocationName: AVFoundation.AVMetadataKey
    /**
     * A key that represents the astronomical body for compatibility with the 3GPP format.
     */
    static quickTimeMetadataKeyLocationBody: AVFoundation.AVMetadataKey
    /**
     * A key that represents a descriptive comment about the location.
     */
    static quickTimeMetadataKeyLocationNote: AVFoundation.AVMetadataKey
    /**
     * A key that represents the single byte describing the movie location.
     */
    static quickTimeMetadataKeyLocationRole: AVFoundation.AVMetadataKey
    /**
     * A key that represents a date and time using the extended format defined in ISO 8601:2004.
     */
    static quickTimeMetadataKeyLocationDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the direction the camera is facing during the shot.
     */
    static quickTimeMetadataKeyDirectionFacing: AVFoundation.AVMetadataKey
    /**
     * A key that represents the direction the camera is moving during the shot.
     */
    static quickTimeMetadataKeyDirectionMotion: AVFoundation.AVMetadataKey
    /**
     * A key that represents the content identifier in QuickTime.
     */
    static quickTimeMetadataKeyContentIdentifier: AVFoundation.AVMetadataKey
    /**
     * A key that represents the accessibility description for the movie file content.
     */
    static quickTimeMetadataKeyAccessibilityDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents that the movie is a montage of other media.
     */
    static quickTimeMetadataKeyIsMontage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the album in iTunes.
     */
    static iTunesMetadataKeyAlbum: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the artist.
     */
    static iTunesMetadataKeyArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents a user comment regarding the content.
     */
    static iTunesMetadataKeyUserComment: AVFoundation.AVMetadataKey
    /**
     * A key that represents an album cover image.
     */
    static iTunesMetadataKeyCoverArt: AVFoundation.AVMetadataKey
    /**
     * A key that represents the copyright statement in iTunes.
     */
    static iTunesMetadataKeyCopyright: AVFoundation.AVMetadataKey
    /**
     * A key that represents the release date for the original recording.
     */
    static iTunesMetadataKeyReleaseDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the person or organization that encoded the media.
     */
    static iTunesMetadataKeyEncodedBy: AVFoundation.AVMetadataKey
    /**
     * A key that represents the predefined genre.
     */
    static iTunesMetadataKeyPredefinedGenre: AVFoundation.AVMetadataKey
    /**
     * A key that represents the genre set by a user in iTunes.
     */
    static iTunesMetadataKeyUserGenre: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the song in iTunes.
     */
    static iTunesMetadataKeySongName: AVFoundation.AVMetadataKey
    /**
     * A key that represents the information relating to the contents title.
     */
    static iTunesMetadataKeyTrackSubTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the software or hardware and settings used for encoding.
     */
    static iTunesMetadataKeyEncodingTool: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the composer.
     */
    static iTunesMetadataKeyComposer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the artist for the album.
     */
    static iTunesMetadataKeyAlbumArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the kind of iTunes account.
     */
    static iTunesMetadataKeyAccountKind: AVFoundation.AVMetadataKey
    /**
     * A key that represents an Apple ID.
     */
    static iTunesMetadataKeyAppleID: AVFoundation.AVMetadataKey
    /**
     * A key that represents the ID for an artist.
     */
    static iTunesMetadataKeyArtistID: AVFoundation.AVMetadataKey
    /**
     * A key that represents the song ID.
     */
    static iTunesMetadataKeySongID: AVFoundation.AVMetadataKey
    /**
     * A key that represents whether an album is a compilation of tracks in iTunes.
     */
    static iTunesMetadataKeyDiscCompilation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the disc number of a multi-CD album in iTunes.
     */
    static iTunesMetadataKeyDiscNumber: AVFoundation.AVMetadataKey
    /**
     * A key that represents the genre ID.
     */
    static iTunesMetadataKeyGenreID: AVFoundation.AVMetadataKey
    /**
     * A key that represents additional grouping information for an album.
     */
    static iTunesMetadataKeyGrouping: AVFoundation.AVMetadataKey
    /**
     * A key that represents the playlist ID.
     */
    static iTunesMetadataKeyPlaylistID: AVFoundation.AVMetadataKey
    /**
     * A key that represents the content rating in iTunes.
     */
    static iTunesMetadataKeyContentRating: AVFoundation.AVMetadataKey
    /**
     * A key that represents the beats per minute of a track in iTunes.
     */
    static iTunesMetadataKeyBeatsPerMin: AVFoundation.AVMetadataKey
    /**
     * A key that represents the order number in iTunes.
     */
    static iTunesMetadataKeyTrackNumber: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the art director.
     */
    static iTunesMetadataKeyArtDirector: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the arranger.
     */
    static iTunesMetadataKeyArranger: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the author.
     */
    static iTunesMetadataKeyAuthor: AVFoundation.AVMetadataKey
    /**
     * A key that represents the lyrics in the recording.
     */
    static iTunesMetadataKeyLyrics: AVFoundation.AVMetadataKey
    /**
     * A key that represents the acknowledgement information in iTunes.
     */
    static iTunesMetadataKeyAcknowledgement: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the conductor.
     */
    static iTunesMetadataKeyConductor: AVFoundation.AVMetadataKey
    /**
     * A key that represents the description information in iTunes.
     */
    static iTunesMetadataKeyDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the director.
     */
    static iTunesMetadataKeyDirector: AVFoundation.AVMetadataKey
    /**
     * A key that represents the equalizer preset option in iTunes.
     */
    static iTunesMetadataKeyEQ: AVFoundation.AVMetadataKey
    /**
     * A key that represents the digital booklet for an album.
     */
    static iTunesMetadataKeyLinerNotes: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the record company.
     */
    static iTunesMetadataKeyRecordCompany: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the original artist.
     */
    static iTunesMetadataKeyOriginalArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the phonogram rights statement.
     */
    static iTunesMetadataKeyPhonogramRights: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the producer.
     */
    static iTunesMetadataKeyProducer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the performer.
     */
    static iTunesMetadataKeyPerformer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the publisher.
     */
    static iTunesMetadataKeyPublisher: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the sound engineer.
     */
    static iTunesMetadataKeySoundEngineer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the soloist.
     */
    static iTunesMetadataKeySoloist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the credits for the source content.
     */
    static iTunesMetadataKeyCredits: AVFoundation.AVMetadataKey
    /**
     * A key that represents the thanks statement in iTunes.
     */
    static iTunesMetadataKeyThanks: AVFoundation.AVMetadataKey
    /**
     * A key that represents the extra materials for an album.
     */
    static iTunesMetadataKeyOnlineExtras: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the executive producer.
     */
    static iTunesMetadataKeyExecProducer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the encryption details of the audio stream.
     */
    static id3MetadataKeyAudioEncryption: AVFoundation.AVMetadataKey
    /**
     * A key that represents an image relating to the audio file.
     */
    static id3MetadataKeyAttachedPicture: AVFoundation.AVMetadataKey
    /**
     * A key that represents the list of seek points within the audio file.
     */
    static id3MetadataKeyAudioSeekPointIndex: AVFoundation.AVMetadataKey
    /**
     * A key that represents additional text information for the media.
     */
    static id3MetadataKeyComments: AVFoundation.AVMetadataKey
    /**
     * A key that represents the commercial details for the media.
     */
    static id3MetadataKeyCommercial: AVFoundation.AVMetadataKey
    /**
     * A key that represents the commerical frame.
     */
    static id3MetadataKeyCommerical: AVFoundation.AVMetadataKey
    /**
     * A key that represents the encryption method used.
     */
    static id3MetadataKeyEncryption: AVFoundation.AVMetadataKey
    /**
     * A key that represents the equalization curve within the audio file.
     */
    static id3MetadataKeyEqualization: AVFoundation.AVMetadataKey
    /**
     * A key that represents the equalization curve within the audio file.
     */
    static id3MetadataKeyEqualization2: AVFoundation.AVMetadataKey
    /**
     * A key that represents the timing codes used for synchronization with key events in a song or sound.
     */
    static id3MetadataKeyEventTimingCodes: AVFoundation.AVMetadataKey
    /**
     * A key that represents the details of a file.
     */
    static id3MetadataKeyGeneralEncapsulatedObject: AVFoundation.AVMetadataKey
    /**
     * A key that represents the grouping of distinct frames.
     */
    static id3MetadataKeyGroupIdentifier: AVFoundation.AVMetadataKey
    /**
     * A key that represents the list of names of contributors to the media.
     */
    static id3MetadataKeyInvolvedPeopleList_v23: AVFoundation.AVMetadataKey
    /**
     * A key that represents the link information from an ID3 tag that might reside in another audio file or alone in a binary file.
     */
    static id3MetadataKeyLink: AVFoundation.AVMetadataKey
    /**
     * A key that represents the ID used to identify the CD in databases such as the Compact Disc Database.
     */
    static id3MetadataKeyMusicCDIdentifier: AVFoundation.AVMetadataKey
    /**
     * A key that represents the lookup table used to increase performance and accuracy of jumps within an MPEG audio file.
     */
    static id3MetadataKeyMPEGLocationLookupTable: AVFoundation.AVMetadataKey
    /**
     * A key that represents the transaction details indicating proof of ownership if signed.
     */
    static id3MetadataKeyOwnership: AVFoundation.AVMetadataKey
    /**
     * A key that represents the information from a software producer that its program uses.
     */
    static id3MetadataKeyPrivate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the play count of the audio file.
     */
    static id3MetadataKeyPlayCounter: AVFoundation.AVMetadataKey
    /**
     * A key that represents the rating for the audio file.
     */
    static id3MetadataKeyPopularimeter: AVFoundation.AVMetadataKey
    /**
     * A key that represents the time offset of the first frame in the stream.
     */
    static id3MetadataKeyPositionSynchronization: AVFoundation.AVMetadataKey
    /**
     * A key that represents the buffer size the server recommends.
     */
    static id3MetadataKeyRecommendedBufferSize: AVFoundation.AVMetadataKey
    /**
     * A key that represents the increase or decrease of volume on each channel while the file plays.
     */
    static id3MetadataKeyRelativeVolumeAdjustment: AVFoundation.AVMetadataKey
    /**
     * A key that represents the increase or decrease of volume on each channel while the file plays.
     */
    static id3MetadataKeyRelativeVolumeAdjustment2: AVFoundation.AVMetadataKey
    /**
     * A key that represents the adjustments to echoes of different kinds.
     */
    static id3MetadataKeyReverb: AVFoundation.AVMetadataKey
    /**
     * A key that represents the location of other tags in a file or stream.
     */
    static id3MetadataKeySeek: AVFoundation.AVMetadataKey
    /**
     * A key that represents the group of frames to sign.
     */
    static id3MetadataKeySignature: AVFoundation.AVMetadataKey
    /**
     * A key that represents the words in the audio file as text in sync with the audio.
     */
    static id3MetadataKeySynchronizedLyric: AVFoundation.AVMetadataKey
    /**
     * A key that represents the tempo codes used for a more accurate description of the tempo of a musical piece.
     */
    static id3MetadataKeySynchronizedTempoCodes: AVFoundation.AVMetadataKey
    /**
     * A key that represents the title of the recording.
     */
    static id3MetadataKeyAlbumTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the beats per minute of the audio.
     */
    static id3MetadataKeyBeatsPerMinute: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the composer.
     */
    static id3MetadataKeyComposer: AVFoundation.AVMetadataKey
    /**
     * A key that represents the media content type.
     */
    static id3MetadataKeyContentType: AVFoundation.AVMetadataKey
    /**
     * A key that represents the copyright statement.
     */
    static id3MetadataKeyCopyright: AVFoundation.AVMetadataKey
    /**
     * A key that represents the date for the recording.
     */
    static id3MetadataKeyDate: AVFoundation.AVMetadataKey
    /**
     * A key that represents the encoding time of the audio.
     */
    static id3MetadataKeyEncodingTime: AVFoundation.AVMetadataKey
    /**
     * A key that represents the number of milliseconds of silence between every song in a playlist.
     */
    static id3MetadataKeyPlaylistDelay: AVFoundation.AVMetadataKey
    /**
     * A key that represents the release time for the original recording.
     */
    static id3MetadataKeyOriginalReleaseTime: AVFoundation.AVMetadataKey
    /**
     * A key that represents the recording time.
     */
    static id3MetadataKeyRecordingTime: AVFoundation.AVMetadataKey
    /**
     * A key that represents the time of the first release.
     */
    static id3MetadataKeyReleaseTime: AVFoundation.AVMetadataKey
    /**
     * A key that represents the time of tagging.
     */
    static id3MetadataKeyTaggingTime: AVFoundation.AVMetadataKey
    /**
     * A key that represents the person or organization responsible for encoding the media.
     */
    static id3MetadataKeyEncodedBy: AVFoundation.AVMetadataKey
    /**
     * A key that represents the writer(s) of the text or lyrics in the recording.
     */
    static id3MetadataKeyLyricist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the file type of the audio.
     */
    static id3MetadataKeyFileType: AVFoundation.AVMetadataKey
    /**
     * A key that represents the time for the recording.
     */
    static id3MetadataKeyTime: AVFoundation.AVMetadataKey
    /**
     * A key that represents the list of names of contributors to the media.
     */
    static id3MetadataKeyInvolvedPeopleList_v24: AVFoundation.AVMetadataKey
    /**
     * A key that indicates the sound belongs to a larger category of sounds or music.
     */
    static id3MetadataKeyContentGroupDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the piece.
     */
    static id3MetadataKeyTitleDescription: AVFoundation.AVMetadataKey
    /**
     * A key that represents the information relating to the contents title.
     */
    static id3MetadataKeySubTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the musical key in which the sound starts.
     */
    static id3MetadataKeyInitialKey: AVFoundation.AVMetadataKey
    /**
     * A key that represents the language of the text or lyrics spoken or sung in the audio.
     */
    static id3MetadataKeyLanguage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the length of the audio file in milliseconds.
     */
    static id3MetadataKeyLength: AVFoundation.AVMetadataKey
    /**
     * A key that represents the mapping between an instrument and the musician that played it.
     */
    static id3MetadataKeyMusicianCreditsList: AVFoundation.AVMetadataKey
    /**
     * A key that represents which media the sound originated from.
     */
    static id3MetadataKeyMediaType: AVFoundation.AVMetadataKey
    /**
     * A key that represents the mood of the audio.
     */
    static id3MetadataKeyMood: AVFoundation.AVMetadataKey
    /**
     * A key that represents the title of the original recording or source of sound.
     */
    static id3MetadataKeyOriginalAlbumTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the original filename for the recording.
     */
    static id3MetadataKeyOriginalFilename: AVFoundation.AVMetadataKey
    /**
     * A key that represents the text writer(s) of the original recording.
     */
    static id3MetadataKeyOriginalLyricist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the performer(s) of the original recording.
     */
    static id3MetadataKeyOriginalArtist: AVFoundation.AVMetadataKey
    /**
     * A key that represents the release year for the original recording.
     */
    static id3MetadataKeyOriginalReleaseYear: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the owner or licensee of the file and it’s contents.
     */
    static id3MetadataKeyFileOwner: AVFoundation.AVMetadataKey
    /**
     * A key that represents the main artist of the recording.
     */
    static id3MetadataKeyLeadPerformer: AVFoundation.AVMetadataKey
    /**
     * A key that represents additional information about the performers in the recording.
     */
    static id3MetadataKeyBand: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the conductor.
     */
    static id3MetadataKeyConductor: AVFoundation.AVMetadataKey
    /**
     * A key that represents the people behind a remix and similar interpretations of another existing piece.
     */
    static id3MetadataKeyModifiedBy: AVFoundation.AVMetadataKey
    /**
     * A key that represents the part of a set the audio came from.
     */
    static id3MetadataKeyPartOfASet: AVFoundation.AVMetadataKey
    /**
     * A key that represents the produced notice.
     */
    static id3MetadataKeyProducedNotice: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the label or publisher.
     */
    static id3MetadataKeyPublisher: AVFoundation.AVMetadataKey
    /**
     * A key that represents the order number of the audio file.
     */
    static id3MetadataKeyTrackNumber: AVFoundation.AVMetadataKey
    /**
     * A key that represents additional recording dates that complement year, date, and time keys.
     */
    static id3MetadataKeyRecordingDates: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the internet radio station streaming the audio.
     */
    static id3MetadataKeyInternetRadioStationName: AVFoundation.AVMetadataKey
    /**
     * A key that represents the name of the owner of the internet radio station streaming the audio.
     */
    static id3MetadataKeyInternetRadioStationOwner: AVFoundation.AVMetadataKey
    /**
     * A key that represents the size of the audio file in bytes.
     */
    static id3MetadataKeySize: AVFoundation.AVMetadataKey
    /**
     * A key that represents how to sort the album.
     */
    static id3MetadataKeyAlbumSortOrder: AVFoundation.AVMetadataKey
    /**
     * A key that represents the performer sort order.
     */
    static id3MetadataKeyPerformerSortOrder: AVFoundation.AVMetadataKey
    /**
     * A key that represents the title sort order.
     */
    static id3MetadataKeyTitleSortOrder: AVFoundation.AVMetadataKey
    /**
     * A key that represents the international standard recording code.
     */
    static id3MetadataKeyInternationalStandardRecordingCode: AVFoundation.AVMetadataKey
    /**
     * A key that represents the software or hardware and settings used for encoding.
     */
    static id3MetadataKeyEncodedWith: AVFoundation.AVMetadataKey
    /**
     * A key that represents the set subtitle the track belongs to.
     */
    static id3MetadataKeySetSubtitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the year of the recording.
     */
    static id3MetadataKeyYear: AVFoundation.AVMetadataKey
    /**
     * A key that represents the user text information frame.
     */
    static id3MetadataKeyUserText: AVFoundation.AVMetadataKey
    /**
     * A key that represents the identifier used to indicate the audio file in a database.
     */
    static id3MetadataKeyUniqueFileIdentifier: AVFoundation.AVMetadataKey
    /**
     * A key that represents the brief description of the terms of use and ownership of the file.
     */
    static id3MetadataKeyTermsOfUse: AVFoundation.AVMetadataKey
    /**
     * A key that represents the lyrics of the song or a text transcription of other vocal activities.
     */
    static id3MetadataKeyUnsynchronizedLyric: AVFoundation.AVMetadataKey
    /**
     * A key that represents the webpage containing purchasing information.
     */
    static id3MetadataKeyCommercialInformation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the webpage describing the terms of use and ownership.
     */
    static id3MetadataKeyCopyrightInformation: AVFoundation.AVMetadataKey
    /**
     * A key that represents the official webpage for the audio file.
     */
    static id3MetadataKeyOfficialAudioFileWebpage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the artist’s official webpage.
     */
    static id3MetadataKeyOfficialArtistWebpage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the official webpage for the source of the audio file.
     */
    static id3MetadataKeyOfficialAudioSourceWebpage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the official homepage of the internet radio station.
     */
    static id3MetadataKeyOfficialInternetRadioStationHomepage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the webpage that handles the process of paying for the audio file.
     */
    static id3MetadataKeyPayment: AVFoundation.AVMetadataKey
    /**
     * A key that represents the official webpage for the publisher.
     */
    static id3MetadataKeyOfficialPublisherWebpage: AVFoundation.AVMetadataKey
    /**
     * A key that represents the user webpage frame.
     */
    static id3MetadataKeyUserURL: AVFoundation.AVMetadataKey
    /**
     * A key that represents the title of a stream.
     */
    static icyMetadataKeyStreamTitle: AVFoundation.AVMetadataKey
    /**
     * A key that represents the web address of a stream.
     */
    static icyMetadataKeyStreamURL: AVFoundation.AVMetadataKey
}