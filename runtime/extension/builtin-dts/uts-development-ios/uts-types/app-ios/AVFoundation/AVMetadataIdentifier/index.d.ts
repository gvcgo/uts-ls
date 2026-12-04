import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines identifiers for metadata formats.
 */
export class AVMetadataIdentifier{
    /**
     * Creates a metadata identifier with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a metadata identifier with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An identifier that represents the title of the media.
     */
    static commonIdentifierTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the creator.
     */
    static commonIdentifierCreator: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the subject information for the media.
     */
    static commonIdentifierSubject: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the description of the media.
     */
    static commonIdentifierDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the publisher.
     */
    static commonIdentifierPublisher: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the contributor.
     */
    static commonIdentifierContributor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the date of the original recording.
     */
    static commonIdentifierCreationDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the last modification date of the media.
     */
    static commonIdentifierLastModifiedDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the media type.
     */
    static commonIdentifierType: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the file format of the media content.
     */
    static commonIdentifierFormat: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the asset ID for the media.
     */
    static commonIdentifierAssetIdentifier: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the source information for the media.
     */
    static commonIdentifierSource: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the language of the text or lyrics spoken or sung in the audio.
     */
    static commonIdentifierLanguage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the relation information for the media.
     */
    static commonIdentifierRelation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the location information for the media.
     */
    static commonIdentifierLocation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the copyright statement.
     */
    static commonIdentifierCopyrights: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the album.
     */
    static commonIdentifierAlbumName: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the author.
     */
    static commonIdentifierAuthor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the artist.
     */
    static commonIdentifierArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents an image relating to the album.
     */
    static commonIdentifierArtwork: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the camera maker.
     */
    static commonIdentifierMake: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the camera model.
     */
    static commonIdentifierModel: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the software used to create the media.
     */
    static commonIdentifierSoftware: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the accessibility description for the media.
     */
    static commonIdentifierAccessibilityDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the album or collection in QuickTime.
     */
    static quickTimeUserDataAlbum: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the arranger of the movie file content.
     */
    static quickTimeUserDataArranger: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the artist of the movie file content.
     */
    static quickTimeUserDataArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the author of the movie file content.
     */
    static quickTimeUserDataAuthor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the chapter.
     */
    static quickTimeUserDataChapter: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a comment regarding the movie file content.
     */
    static quickTimeUserDataComment: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the composer of the movie file content.
     */
    static quickTimeUserDataComposer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the copyright statement in QuickTime.
     */
    static quickTimeUserDataCopyright: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the creation date of the movie file content.
     */
    static quickTimeUserDataCreationDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the description of the movie file content.
     */
    static quickTimeUserDataDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the director of the movie file content.
     */
    static quickTimeUserDataDirector: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the disclaimer regarding the movie file content.
     */
    static quickTimeUserDataDisclaimer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the person or organization responsible for encoding the movie file content.
     */
    static quickTimeUserDataEncodedBy: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the full name of the movie file content.
     */
    static quickTimeUserDataFullName: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the genre or genres to which the movie content conforms.
     */
    static quickTimeUserDataGenre: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the host computer.
     */
    static quickTimeUserDataHostComputer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents general information about the movie file content.
     */
    static quickTimeUserDataInformation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the keywords for the movie file content.
     */
    static quickTimeUserDataKeywords: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the camera maker.
     */
    static quickTimeUserDataMake: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the camera model.
     */
    static quickTimeUserDataModel: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the original artist of the movie file content.
     */
    static quickTimeUserDataOriginalArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the original format of the movie file content.
     */
    static quickTimeUserDataOriginalFormat: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the original source of the movie file content.
     */
    static quickTimeUserDataOriginalSource: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the performers in the movie file content.
     */
    static quickTimeUserDataPerformers: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the producer of the movie file content.
     */
    static quickTimeUserDataProducer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the publisher of the movie file content.
     */
    static quickTimeUserDataPublisher: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the product.
     */
    static quickTimeUserDataProduct: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of software used to create the movie file content.
     */
    static quickTimeUserDataSoftware: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the special hardware and software requirements for playback.
     */
    static quickTimeUserDataSpecialPlaybackRequirements: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a track in the movie file content.
     */
    static quickTimeUserDataTrack: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the warning text for the movie file content.
     */
    static quickTimeUserDataWarning: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the writer of the movie file content.
     */
    static quickTimeUserDataWriter: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the webpage for the movie file content.
     */
    static quickTimeUserDataURLLink: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the geographic point location by coordinates as defined in ISO 6709:2008.
     */
    static quickTimeUserDataLocationISO6709: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of a track in the movie file content.
     */
    static quickTimeUserDataTrackName: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the credits of movie source content.
     */
    static quickTimeUserDataCredits: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the phonogram rights statement.
     */
    static quickTimeUserDataPhonogramRights: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the tagged characteristic.
     */
    static quickTimeUserDataTaggedCharacteristic: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the accessibility description for the movie file content.
     */
    static quickTimeUserDataAccessibilityDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the copyright statement.
     */
    static isoUserDataCopyright: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the date for the media content.
     */
    static isoUserDataDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the tagged media characteristic used for identifying accessibility features.
     */
    static isoUserDataTaggedCharacteristic: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the accessibility description for the media content.
     */
    static isoUserDataAccessibilityDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the copyright statement.
     */
    static identifier3GPUserDataCopyright: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the author of the media.
     */
    static identifier3GPUserDataAuthor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents information about the performer.
     */
    static identifier3GPUserDataPerformer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the genre of the media.
     */
    static identifier3GPUserDataGenre: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the recording year for the media.
     */
    static identifier3GPUserDataRecordingYear: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the location information for the media.
     */
    static identifier3GPUserDataLocation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the title for the media.
     */
    static identifier3GPUserDataTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the description for the media.
     */
    static identifier3GPUserDataDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the collection name for the media.
     */
    static identifier3GPUserDataCollection: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the user rating.
     */
    static identifier3GPUserDataUserRating: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the media thumbnail.
     */
    static identifier3GPUserDataThumbnail: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the text for the album and track titles.
     */
    static identifier3GPUserDataAlbumAndTrack: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the list of keywords for the media.
     */
    static identifier3GPUserDataKeywordList: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the classification of the media content.
     */
    static identifier3GPUserDataMediaClassification: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the rating of the media content.
     */
    static identifier3GPUserDataMediaRating: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the author of the movie file content.
     */
    static quickTimeMetadataAuthor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a comment regarding the movie file content.
     */
    static quickTimeMetadataComment: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the copyright statement for the movie file content.
     */
    static quickTimeMetadataCopyright: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the creation date of the movie file content.
     */
    static quickTimeMetadataCreationDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the director of the movie file content.
     */
    static quickTimeMetadataDirector: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the display name of the movie file content.
     */
    static quickTimeMetadataDisplayName: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents general information about the movie file content.
     */
    static quickTimeMetadataInformation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the keywords for the movie file content.
     */
    static quickTimeMetadataKeywords: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the producer of the movie file content.
     */
    static quickTimeMetadataProducer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the publisher of the movie file content.
     */
    static quickTimeMetadataPublisher: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the album or collection in QuickTime.
     */
    static quickTimeMetadataAlbum: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the artist of the movie file content.
     */
    static quickTimeMetadataArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents an image relating to the movie file content.
     */
    static quickTimeMetadataArtwork: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the description of the movie file content.
     */
    static quickTimeMetadataDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of software used to create the movie file content.
     */
    static quickTimeMetadataSoftware: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the recording year of the movie file content.
     */
    static quickTimeMetadataYear: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the genre or genres to which the movie content conforms.
     */
    static quickTimeMetadataGenre: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents iXML information for the movie file content.
     */
    static quickTimeMetadataiXML: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the geographic point location by coordinates as defined in ISO 6709:2008.
     */
    static quickTimeMetadataLocationISO6709: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the camera maker.
     */
    static quickTimeMetadataMake: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the camera model.
     */
    static quickTimeMetadataModel: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the arranger of the movie file content.
     */
    static quickTimeMetadataArranger: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the person or organization responsible for encoding the movie file content.
     */
    static quickTimeMetadataEncodedBy: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the original artist of the movie file content.
     */
    static quickTimeMetadataOriginalArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the performer in the movie file content.
     */
    static quickTimeMetadataPerformer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the composer of the movie file content.
     */
    static quickTimeMetadataComposer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the credits of the movie source content.
     */
    static quickTimeMetadataCredits: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the phonogram rights statement.
     */
    static quickTimeMetadataPhonogramRights: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the camera identifier in QuickTime.
     */
    static quickTimeMetadataCameraIdentifier: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the camera frame readout time in QuickTime.
     */
    static quickTimeMetadataCameraFrameReadoutTime: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the title of the movie file content.
     */
    static quickTimeMetadataTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a name that indicates a user-defined collection.
     */
    static quickTimeMetadataCollectionUser: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the rating or relative value of the movie.
     */
    static quickTimeMetadataRatingUser: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the location.
     */
    static quickTimeMetadataLocationName: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the astronomical body for compatibility with the 3GPP format.
     */
    static quickTimeMetadataLocationBody: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a descriptive comment about the location.
     */
    static quickTimeMetadataLocationNote: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the single byte describing the movie location.
     */
    static quickTimeMetadataLocationRole: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a date and time using the extended format defined in ISO 8601:2004.
     */
    static quickTimeMetadataLocationDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the direction the camera is facing during the shot.
     */
    static quickTimeMetadataDirectionFacing: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the direction the camera is moving during the shot.
     */
    static quickTimeMetadataDirectionMotion: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the affine transform preference for the movie file content.
     */
    static quickTimeMetadataPreferredAffineTransform: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a detected face in the movie file content.
     */
    static quickTimeMetadataDetectedFace: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a detected human body in the movie file content.
     */
    static quickTimeMetadataDetectedHumanBody: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a detected cat body in the movie file content.
     */
    static quickTimeMetadataDetectedCatBody: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a detected dog body in the movie file content.
     */
    static quickTimeMetadataDetectedDogBody: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a detected salient object in the movie file content.
     */
    static quickTimeMetadataDetectedSalientObject: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the orientation of the movie file content.
     */
    static quickTimeMetadataVideoOrientation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the content identifier in QuickTime.
     */
    static quickTimeMetadataContentIdentifier: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the accessibility description for the movie file content.
     */
    static quickTimeMetadataAccessibilityDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents that a movie is a montage of other media.
     */
    static quickTimeMetadataIsMontage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents whether the live photo movie used auto mode.
     */
    static quickTimeMetadataAutoLivePhoto: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the vitality score of the Live Photo movie.
     */
    static quickTimeMetadataLivePhotoVitalityScore: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the version of the algorithm responsible for scoring the Live Photo movie for vitality.
     */
    static quickTimeMetadataLivePhotoVitalityScoringVersion: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a score that indicates the quality of an asset.
     */
    static quickTimeMetadataSpatialOverCaptureQualityScore: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the version of the algorithm responsible for generating a score.
     */
    static quickTimeMetadataSpatialOverCaptureQualityScoringVersion: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the horizontal accuracy of the location data.
     */
    static quickTimeMetadataLocationHorizontalAccuracyInMeters: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the album in iTunes.
     */
    static iTunesMetadataAlbum: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the artist.
     */
    static iTunesMetadataArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents a user comment regarding the content.
     */
    static iTunesMetadataUserComment: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents an album cover image.
     */
    static iTunesMetadataCoverArt: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the copyright statement in iTunes.
     */
    static iTunesMetadataCopyright: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the release date for the original recording.
     */
    static iTunesMetadataReleaseDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the person or organization responsible for encoding the media.
     */
    static iTunesMetadataEncodedBy: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the predefined genre.
     */
    static iTunesMetadataPredefinedGenre: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the genre set by a user in iTunes.
     */
    static iTunesMetadataUserGenre: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the song in iTunes.
     */
    static iTunesMetadataSongName: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the information relating to the contents title.
     */
    static iTunesMetadataTrackSubTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the software or hardware and settings used for encoding.
     */
    static iTunesMetadataEncodingTool: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the composer.
     */
    static iTunesMetadataComposer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the artist for the album.
     */
    static iTunesMetadataAlbumArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the kind of iTunes account.
     */
    static iTunesMetadataAccountKind: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents an Apple ID.
     */
    static iTunesMetadataAppleID: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the ID for an artist.
     */
    static iTunesMetadataArtistID: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the song ID.
     */
    static iTunesMetadataSongID: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents whether an album is a compilation of tracks in iTunes.
     */
    static iTunesMetadataDiscCompilation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the disc number of a multi-CD album in iTunes.
     */
    static iTunesMetadataDiscNumber: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the genre ID.
     */
    static iTunesMetadataGenreID: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents additional grouping information for an album.
     */
    static iTunesMetadataGrouping: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the playlist ID.
     */
    static iTunesMetadataPlaylistID: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the content rating in iTunes.
     */
    static iTunesMetadataContentRating: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the beats per minute of a track in iTunes.
     */
    static iTunesMetadataBeatsPerMin: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the order number in iTunes.
     */
    static iTunesMetadataTrackNumber: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the art director.
     */
    static iTunesMetadataArtDirector: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the arranger.
     */
    static iTunesMetadataArranger: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the author.
     */
    static iTunesMetadataAuthor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the lyrics in the recording.
     */
    static iTunesMetadataLyrics: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the acknowledgement information in iTunes.
     */
    static iTunesMetadataAcknowledgement: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the conductor.
     */
    static iTunesMetadataConductor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the description information in iTunes.
     */
    static iTunesMetadataDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the director.
     */
    static iTunesMetadataDirector: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the equalizer preset option in iTunes.
     */
    static iTunesMetadataEQ: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the digital booklet for an album.
     */
    static iTunesMetadataLinerNotes: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the record company.
     */
    static iTunesMetadataRecordCompany: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the original artist.
     */
    static iTunesMetadataOriginalArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the phonogram rights statement.
     */
    static iTunesMetadataPhonogramRights: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the producer.
     */
    static iTunesMetadataProducer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the performer.
     */
    static iTunesMetadataPerformer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the publisher.
     */
    static iTunesMetadataPublisher: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the sound engineer.
     */
    static iTunesMetadataSoundEngineer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the soloist.
     */
    static iTunesMetadataSoloist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the credits for the source content.
     */
    static iTunesMetadataCredits: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the thanks statement in iTunes.
     */
    static iTunesMetadataThanks: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the extra materials for an album.
     */
    static iTunesMetadataOnlineExtras: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the executive producer.
     */
    static iTunesMetadataExecProducer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the encryption details of the audio stream.
     */
    static id3MetadataAudioEncryption: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents an image relating to the audio file.
     */
    static id3MetadataAttachedPicture: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the list of seek points within the audio file.
     */
    static id3MetadataAudioSeekPointIndex: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents additional text information for the media.
     */
    static id3MetadataComments: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the commercial details for the media.
     */
    static id3MetadataCommercial: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the commerical frame.
     */
    static id3MetadataCommerical: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the encryption method used.
     */
    static id3MetadataEncryption: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the equalization curve within the audio file.
     */
    static id3MetadataEqualization: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the equalization curve within the audio file.
     */
    static id3MetadataEqualization2: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the timing codes used for synchronization with key events in a song or sound.
     */
    static id3MetadataEventTimingCodes: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the details of a file.
     */
    static id3MetadataGeneralEncapsulatedObject: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the grouping of distinct frames.
     */
    static id3MetadataGroupIdentifier: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the list of names of contributors to the media.
     */
    static id3MetadataInvolvedPeopleList_v23: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the link information from an ID3 tag that might reside in another audio file or alone in a binary file.
     */
    static id3MetadataLink: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the ID used to identify the CD in databases such as the Compact Disc Database.
     */
    static id3MetadataMusicCDIdentifier: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the lookup table used to increase performance and accuracy of jumps within an MPEG audio file.
     */
    static id3MetadataMPEGLocationLookupTable: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the transaction details indicating proof of ownership if signed.
     */
    static id3MetadataOwnership: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the information from a software producer that its program uses.
     */
    static id3MetadataPrivate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the play count of the audio file.
     */
    static id3MetadataPlayCounter: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the rating for the audio file.
     */
    static id3MetadataPopularimeter: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the time offset of the first frame in the stream.
     */
    static id3MetadataPositionSynchronization: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the buffer size the server recommends.
     */
    static id3MetadataRecommendedBufferSize: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the increase or decrease of volume on each channel while the file plays.
     */
    static id3MetadataRelativeVolumeAdjustment: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the increase or decrease of volume on each channel while the file plays.
     */
    static id3MetadataRelativeVolumeAdjustment2: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the adjustments to echoes of different kinds.
     */
    static id3MetadataReverb: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the location of other tags in a file or stream.
     */
    static id3MetadataSeek: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the group of frames to sign.
     */
    static id3MetadataSignature: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the words in the audio file as text in sync with the audio.
     */
    static id3MetadataSynchronizedLyric: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the tempo codes used for a more accurate description of the tempo of a musical piece.
     */
    static id3MetadataSynchronizedTempoCodes: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the title of the recording.
     */
    static id3MetadataAlbumTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the beats per minute of the audio.
     */
    static id3MetadataBeatsPerMinute: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the composer.
     */
    static id3MetadataComposer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the media content type.
     */
    static id3MetadataContentType: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the copyright statement.
     */
    static id3MetadataCopyright: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the date for the recording.
     */
    static id3MetadataDate: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the encoding time of the audio.
     */
    static id3MetadataEncodingTime: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the number of milliseconds of silence between every song in a playlist.
     */
    static id3MetadataPlaylistDelay: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the release time for the original recording.
     */
    static id3MetadataOriginalReleaseTime: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the recording time.
     */
    static id3MetadataRecordingTime: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the time of the first release.
     */
    static id3MetadataReleaseTime: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the time of tagging.
     */
    static id3MetadataTaggingTime: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the person or organization responsible for encoding the media.
     */
    static id3MetadataEncodedBy: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the writer(s) of the text or lyrics in the recording.
     */
    static id3MetadataLyricist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the file type of the audio.
     */
    static id3MetadataFileType: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the time for the recording.
     */
    static id3MetadataTime: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the list of names of contributors to the media.
     */
    static id3MetadataInvolvedPeopleList_v24: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that indicates the sound belongs to a larger category of sounds or music.
     */
    static id3MetadataContentGroupDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the piece.
     */
    static id3MetadataTitleDescription: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the information relating to the contents title.
     */
    static id3MetadataSubTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the musical key in which the sound starts.
     */
    static id3MetadataInitialKey: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the language of the text or lyrics spoken or sung in the audio.
     */
    static id3MetadataLanguage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the length of the audio file in milliseconds.
     */
    static id3MetadataLength: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the mapping between an instrument and the musician that played it.
     */
    static id3MetadataMusicianCreditsList: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents which media the sound originated from.
     */
    static id3MetadataMediaType: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the mood of the audio.
     */
    static id3MetadataMood: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the title of the original recording or source of sound.
     */
    static id3MetadataOriginalAlbumTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the original filename for the recording.
     */
    static id3MetadataOriginalFilename: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the text writer(s) of the original recording.
     */
    static id3MetadataOriginalLyricist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the performer(s) of the original recording.
     */
    static id3MetadataOriginalArtist: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the release year for the original recording.
     */
    static id3MetadataOriginalReleaseYear: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the owner or licensee of the file and it’s contents.
     */
    static id3MetadataFileOwner: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the main artist of the recording.
     */
    static id3MetadataLeadPerformer: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents additional information about the performers in the recording.
     */
    static id3MetadataBand: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the conductor.
     */
    static id3MetadataConductor: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the people behind a remix and similar interpretations of another existing piece.
     */
    static id3MetadataModifiedBy: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the part of a set the audio came from.
     */
    static id3MetadataPartOfASet: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the produced notice.
     */
    static id3MetadataProducedNotice: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the label or publisher.
     */
    static id3MetadataPublisher: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the order number of the audio file.
     */
    static id3MetadataTrackNumber: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents additional recording dates that complement year, date, and time identifiers.
     */
    static id3MetadataRecordingDates: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the internet radio station streaming the audio.
     */
    static id3MetadataInternetRadioStationName: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the name of the owner of the internet radio station streaming the audio.
     */
    static id3MetadataInternetRadioStationOwner: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the size of the audio file in bytes.
     */
    static id3MetadataSize: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents how to sort the album.
     */
    static id3MetadataAlbumSortOrder: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the performer sort order.
     */
    static id3MetadataPerformerSortOrder: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the title sort order.
     */
    static id3MetadataTitleSortOrder: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the international standard recording code.
     */
    static id3MetadataInternationalStandardRecordingCode: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the software or hardware and settings used for encoding.
     */
    static id3MetadataEncodedWith: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the set subtitle the track belongs to.
     */
    static id3MetadataSetSubtitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the year of the recording.
     */
    static id3MetadataYear: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the user text information frame.
     */
    static id3MetadataUserText: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the identifier used to indicate the audio file in a database.
     */
    static id3MetadataUniqueFileIdentifier: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the brief description of the terms of use and ownership of the file.
     */
    static id3MetadataTermsOfUse: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the lyrics of the song or a text transcription of other vocal activities.
     */
    static id3MetadataUnsynchronizedLyric: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the webpage containing purchasing information.
     */
    static id3MetadataCommercialInformation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the webpage describing the terms of use and ownership.
     */
    static id3MetadataCopyrightInformation: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the official webpage for the audio file.
     */
    static id3MetadataOfficialAudioFileWebpage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the artist’s official webpage.
     */
    static id3MetadataOfficialArtistWebpage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the official webpage for the source of the audio file.
     */
    static id3MetadataOfficialAudioSourceWebpage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the official homepage of the internet radio station.
     */
    static id3MetadataOfficialInternetRadioStationHomepage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the webpage that handles the process of paying for the audio file.
     */
    static id3MetadataPayment: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the official webpage for the publisher.
     */
    static id3MetadataOfficialPublisherWebpage: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the user webpage frame.
     */
    static id3MetadataUserURL: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the title of a stream.
     */
    static icyMetadataStreamTitle: AVFoundation.AVMetadataIdentifier
    /**
     * An identifier that represents the web address of a stream.
     */
    static icyMetadataStreamURL: AVFoundation.AVMetadataIdentifier
}