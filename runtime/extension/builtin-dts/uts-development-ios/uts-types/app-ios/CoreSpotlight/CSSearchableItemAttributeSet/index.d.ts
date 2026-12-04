import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * The set of properties to display for a searchable item.
 */
export class CSSearchableItemAttributeSet extends ObjectiveC.NSObject{
    /**
     * Creates an attribute set for the specified content type.
     * @paramLabel itemContentType
     */
    constructor(itemContentType: Swift.String);
    /**
     * Creates an attribute set for the specified content type.
     * @paramLabel contentType
     */
    constructor(contentType: UniformTypeIdentifiers.UTType);
    /**
     * Creates an attribute set for the specified content type.
     */
    constructor();
    /**
     * Sets the value for a custom attribute key.
     * @paramLabel _
     * @paramLabel forCustomKey
     */
    setValue(param1: Foundation.NSSecureCoding, forCustomKey: CoreSpotlight.CSCustomAttributeKey): void;
    /**
     * Returns the value associated with the specified custom attribute key.
     * @paramLabel forCustomKey
     */
    value(forCustomKey: CoreSpotlight.CSCustomAttributeKey): Foundation.NSSecureCoding;
    /**
     * A localized string that contains the name of the item, suitable to display in the user interface.
     */
    displayName: Swift.String
    /**
     * An array of localized strings that represent alternate display names for the item.
     */
    alternateNames: Swift.String[]
    /**
     * The complete path to the item.
     */
    path: Swift.String
    /**
     * The file URL of the content to index.
     */
    contentURL: Foundation.URL
    /**
     * The local file URL of the thumbnail image for the item.
     */
    thumbnailURL: Foundation.URL
    /**
     * Image data that represents the thumbnail of the item.
     */
    thumbnailData: Foundation.Data
    /**
     * The local file URL of the thumbnail image for the item when Dark Mode is active.
     */
    darkThumbnailURL: Foundation.URL
    /**
     * The unique identifier for the item to which the activity is related.
     */
    relatedUniqueIdentifier: Swift.String
    /**
     * The unique identifier for the item to which the activity is related, but not linked.
     */
    weakRelatedUniqueIdentifier: Swift.String
    /**
     * The date on which the last metadata attribute was changed.
     */
    metadataModificationDate: Foundation.Date
    /**
     * The uniform type identifier (UTI) of the item.
     */
    contentType: Swift.String
    /**
     * An attribute type that identifies a custom hierarchy of types to describe the attributes of your item.
     */
    contentTypeTree: Swift.String[]
    /**
     * An array of keywords associated with the item, such as work, birthday, important, and so on.
     */
    keywords: Swift.String[]
    /**
     * The title of the item.
     */
    title: Swift.String
    /**
     * A version string associated with the file.
     */
    version: Swift.String
    /**
     * A value that indicates the user created the item.
     */
    userCreated: Foundation.NSNumber
    /**
     * A value that indicates the user purchased or owns the item.
     */
    userOwned: Foundation.NSNumber
    /**
     * A value that indicates the user selected the item.
     */
    userCurated: Foundation.NSNumber
    /**
     * A number that indicates the relative importance of the item among other items from the app.
     */
    rankingHint: Foundation.NSNumber
    /**
     * An identifier that represents the domain or owner of the item.
     */
    domainIdentifier: Swift.String
    /**
     * A value that indicates whether the item contains information sufficient to allow a phone call to a number associated with the item.
     */
    supportsPhoneCall: Foundation.NSNumber
    /**
     * A value that indicates whether the item contains information sufficient to provide navigation to the location it represents.
     */
    supportsNavigation: Foundation.NSNumber
    /**
     * The identifiers that specify custom actions the app supports for the item.
     */
    actionIdentifiers: Swift.String[]
    /**
     * The file type of the item to enable the user to share items from Spotlight.
     */
    sharedItemContentType: UniformTypeIdentifiers.UTType
    /**
     * The title of the container to which the item belongs.
     */
    containerTitle: Swift.String
    /**
     * A localized string that specifies the name of a container to which the item belongs, suitable to display in the user interface.
     */
    containerDisplayName: Swift.String
    /**
     * The identifier of the container to which the item belongs.
     */
    containerIdentifier: Swift.String
    /**
     * The order of the item within the container.
     */
    containerOrder: Foundation.NSNumber
    /**
     * An array of identifiers that corresponds to data representations the delegate provides.
     */
    providerDataTypeIdentifiers: Swift.String[]
    /**
     * An array of identifiers that corresponds to file representations the delegate provides.
     */
    providerFileTypeIdentifiers: Swift.String[]
    /**
     * An array of identifiers that corresponds to in-place file representations the delegate provides.
     */
    providerInPlaceFileTypeIdentifiers: Swift.String[]
    /**
     * The subject of the document.
     */
    subject: Swift.String
    /**
     * The theme of the document.
     */
    theme: Swift.String
    /**
     * A description of the item’s content.
     */
    contentDescription: Swift.String
    /**
     * A formal identifier that references the document the item represents.
     */
    identifier: Swift.String
    /**
     * A class of entity for which the item is intended or useful. 
     */
    audiences: Swift.String[]
    /**
     * The size of the document file.
     */
    fileSize: Foundation.NSNumber
    /**
     * The number of pages in the document.
     */
    pageCount: Foundation.NSNumber
    /**
     * The width of the document page, in points (72 points per inch).
     */
    pageWidth: Foundation.NSNumber
    /**
     * The height of the document page, in points (72 points per inch).
     */
    pageHeight: Foundation.NSNumber
    /**
     * The security method (a type of encryption) that protects the document file.
     */
    securityMethod: Swift.String
    /**
     * The name of the app that created the content.
     */
    creator: Swift.String
    /**
     * The name of the apps that converted the original content into a PDF stream.
     */
    encodingApplications: Swift.String[]
    /**
     * A description of the kind of document the item represents.
     */
    kind: Swift.String
    /**
     * An array of font names the document uses.
     */
    fontNames: Swift.String[]
    /**
     * The date on which the item is due.
     */
    dueDate: Foundation.Date
    /**
     * The date on which the item was completed.
     */
    completionDate: Foundation.Date
    /**
     * The start date for the item.
     */
    startDate: Foundation.Date
    /**
     * The end date for the item.
     */
    endDate: Foundation.Date
    /**
     * An array of important dates associated with the item.
     */
    importantDates: Foundation.Date[]
    /**
     * A value that indicates if the event covers an entire day.
     */
    allDay: Foundation.NSNumber
    /**
     * The unique identifier for the account with which the message is associated, if any.
     */
    accountIdentifier: Swift.String
    /**
     * An array of the canonical handles for the account with which the message is associated.
     */
    accountHandles: Swift.String[]
    /**
     * The HTML content of the document encoded as an NSData object representing a UTF-8 encoded string.
     */
    htmlContentData: Foundation.Data
    /**
     * The textual content of the message.
     */
    textContent: Swift.String
    /**
     * An array of 
 objects representing the content of the From: field in an item.
     */
    authors: CoreSpotlight.CSPerson[]
    /**
     * An array of 
 objects representing the content of the To: field in an email message.
     */
    primaryRecipients: CoreSpotlight.CSPerson[]
    /**
     * An array of 
 objects representing the content of the Cc: field in an email message.
     */
    additionalRecipients: CoreSpotlight.CSPerson[]
    /**
     * An array of 
 objects representing the content of the Bcc: field in an email message.
     */
    hiddenAdditionalRecipients: CoreSpotlight.CSPerson[]
    /**
     * A dictionary that contains all the headers of the message.
     */
    emailHeaders: 
    /**
     * An array of mailbox identifiers associated with the message.
     */
    mailboxIdentifiers: Swift.String[]
    /**
     * An array of names representing the authors who have worked on the message.
     */
    authorNames: Swift.String[]
    /**
     * An array of names representing the recipients of this message.
     */
    recipientNames: Swift.String[]
    /**
     * An array of email addresses associated with the author of the message.
     */
    authorEmailAddresses: Swift.String[]
    /**
     * An array of email addresses associated with the recipient.
     */
    recipientEmailAddresses: Swift.String[]
    /**
     * An array of addresses associated with the author of the message.
     */
    authorAddresses: Swift.String[]
    /**
     * An array of addresses associated with the recipients of the message.
     */
    recipientAddresses: Swift.String[]
    /**
     * An array of phone numbers associated with the message.
     */
    phoneNumbers: Swift.String[]
    /**
     * An array of email addresses associated with the message.
     */
    emailAddresses: Swift.String[]
    /**
     * An array of instant message addresses for the message.
     */
    instantMessageAddresses: Swift.String[]
    /**
     * A value that indicates if the message is likely to be considered junk.
     */
    likelyJunk: Foundation.NSNumber
    /**
     * A list of editors who have worked on the file.
     */
    editors: Swift.String[]
    /**
     * A list of people who are visible in an image or movie or written about in a document.
     */
    participants: Swift.String[]
    /**
     * A list of projects of which this file is a part.
     */
    projects: Swift.String[]
    /**
     * The most recent date on which the file was downloaded or received.
     */
    downloadedDate: Foundation.Date
    /**
     * An array of sources from which the media was obtained.
     */
    contentSources: Swift.String[]
    /**
     * A comment related to the media file.
     */
    comment: Swift.String
    /**
     * The copyright date of the content.
     */
    copyright: Swift.String
    /**
     * The date on which the file was last used.
     */
    lastUsedDate: Foundation.Date
    /**
     * The creation date of an edited or optimized version of the song or composition.
     */
    contentCreationDate: Foundation.Date
    /**
     * The date on which the contents of the file was last modified.
     */
    contentModificationDate: Foundation.Date
    /**
     * The date on which the item was moved into its current location.
     */
    addedDate: Foundation.Date
    /**
     * The duration (if appropriate) of the content of the file, in seconds.
     */
    duration: Foundation.NSNumber
    /**
     * A list of contacts who are associated with the content in some way, not including the author.
     */
    contactKeywords: Swift.String[]
    /**
     * The codecs used to encode/decode the media.
     */
    codecs: Swift.String[]
    /**
     * The media types present in the content.
     */
    mediaTypes: Swift.String[]
    /**
     * A value that indicates if the content is prepared for streaming.
     */
    streamable: Foundation.NSNumber
    /**
     * The total bit rate of the media, combining audio and video.
     */
    totalBitRate: Foundation.NSNumber
    /**
     * The video bit rate of the media.
     */
    videoBitRate: Foundation.NSNumber
    /**
     * The audio bit rate of the media.
     */
    audioBitRate: Foundation.NSNumber
    /**
     * The delivery type of the file.
     */
    deliveryType: Foundation.NSNumber
    /**
     * A list of companies or organizations that created the content.
     */
    organizations: Swift.String[]
    /**
     * Indicates the role of the content creator.
     */
    role: Swift.String
    /**
     * A list of the included languages for the intellectual content of the media.
     */
    languages: Swift.String[]
    /**
     * A link to information about the rights held in and over the media.
     */
    rights: Swift.String
    /**
     * A list of people, organizations, services, or other entities responsible for making the media available.
     */
    publishers: Swift.String[]
    /**
     * A list of people, organizations, or services that made contributions to the media content.
     */
    contributors: Swift.String[]
    /**
     * A list of descriptors that specify the extent or scope of the media.
     */
    coverage: Swift.String[]
    /**
     * The user-supplied rating of the media.
     */
    rating: Foundation.NSNumber
    /**
     * A description of the rating.
     */
    ratingDescription: Swift.String
    /**
     * A user-supplied play count for the media.
     */
    playCount: Foundation.NSNumber
    /**
     * Information about the media.
     */
    information: Swift.String
    /**
     * The name of the director of the media (for example, a movie director).
     */
    director: Swift.String
    /**
     * The producer of the content.
     */
    producer: Swift.String
    /**
     * The genre of the media.
     */
    genre: Swift.String
    /**
     * A list of performers in the media.
     */
    performers: Swift.String[]
    /**
     * The original format of the media.
     */
    originalFormat: Swift.String
    /**
     * The original source of the media.
     */
    originalSource: Swift.String
    /**
     * A value that indicates if the media is local.
     */
    local: Foundation.NSNumber
    /**
     * A value that indicates if the media contains explicit content.
     */
    contentRating: Foundation.NSNumber
    /**
     * The URL associated with the media.
     */
    url: Foundation.URL
    /**
     * The sample rate of the audio data the file contains, as a float value representing Hz (audio frames per second), such as 44100.0 or 22254.54.
     */
    audioSampleRate: Foundation.NSNumber
    /**
     * The number of channels in the audio data that the file contains.
     */
    audioChannelCount: Foundation.NSNumber
    /**
     * The tempo of the music that the audio file contains, in beats per minute.
     */
    tempo: Foundation.NSNumber
    /**
     * The musical key of the song or audio composition that the file contains, such as C, Dm, or F#m.
     */
    keySignature: Swift.String
    /**
     * The time signature of the musical composition that the audio or MIDI file contains, in a string, such as "4/4" or "7/8".
     */
    timeSignature: Swift.String
    /**
     * The name of the application that encoded the data the audio file contains.
     */
    audioEncodingApplication: Swift.String
    /**
     * The composer of the song or audio composition that the audio file contains.
     */
    composer: Swift.String
    /**
     * The lyricist or text writer for the song or audio composition that the file contains.
     */
    lyricist: Swift.String
    /**
     * The title for a collection of audio media.
     */
    album: Swift.String
    /**
     * The artist associated with the media.
     */
    artist: Swift.String
    /**
     * The track number of a song or audio composition when part of an album.
     */
    audioTrackNumber: Foundation.NSNumber
    /**
     * The recording date of the song or composition.
     */
    recordingDate: Foundation.Date
    /**
     * The musical genre of the song or audio composition that the file contains, such as jazz, pop, rock, or classical.
     */
    musicalGenre: Swift.String
    /**
     * A value that indicates whether the MIDI sequence the file contains is set up for use with a general MIDI device.
     */
    generalMIDISequence: Foundation.NSNumber
    /**
     * The category of the instrument associated with the audio file.
     */
    musicalInstrumentCategory: Swift.String
    /**
     * The name of an instrument within the context of an instrument category.
     */
    musicalInstrumentName: Swift.String
    /**
     * The height of the item, such as image or video frame height, in pixels.
     */
    pixelHeight: Foundation.NSNumber
    /**
     * The width of the item, such as image or video frame width, in pixels.
     */
    pixelWidth: Foundation.NSNumber
    /**
     * The total number of pixels in the image.
     */
    pixelCount: Foundation.NSNumber
    /**
     * The color space model the image uses, such as RGB, CMYK, YUV, or YCbCr.
     */
    colorSpace: Swift.String
    /**
     * The number of bits per sample.
     */
    bitsPerSample: Foundation.NSNumber
    /**
     * A value that indicates if the camera used a flash to capture the image.
     */
    flashOn: Foundation.NSNumber
    /**
     * The actual focal length of the lens, in millimeters.
     */
    focalLength: Foundation.NSNumber
    /**
     * A value that indicates if the focal length is 35mm.
     */
    focalLength35mm: Foundation.NSNumber
    /**
     * The manufacturer of the device that captured the image.
     */
    acquisitionMake: Swift.String
    /**
     * The model of the device that captured the image.
     */
    acquisitionModel: Swift.String
    /**
     * The owner of the camera that captured the image.
     */
    cameraOwner: Swift.String
    /**
     * The model of the lens that captured the image.
     */
    lensModel: Swift.String
    /**
     * The ISO speed setting at the time the camera captured the image.
     */
    isoSpeed: Foundation.NSNumber
    /**
     * The orientation of the data.
     */
    orientation: Foundation.NSNumber
    /**
     * An array that contains the names of the various layers in the file.
     */
    layerNames: Swift.String[]
    /**
     * The white balance setting when the camera captured the image.
     */
    whiteBalance: Foundation.NSNumber
    /**
     * The size of the lens aperture at the time the camera captured the image, as a log-scale APEX value.
     */
    aperture: Foundation.NSNumber
    /**
     * The name of the color profile the camera used for the image.
     */
    profileName: Swift.String
    /**
     * The resolution width of the image, in DPI.
     */
    resolutionWidthDPI: Foundation.NSNumber
    /**
     * The resolution height of the image, in DPI.
     */
    resolutionHeightDPI: Foundation.NSNumber
    /**
     * The mode the camera used for the exposure of the image.
     */
    exposureMode: Foundation.NSNumber
    /**
     * The time that the lens was open during exposure, in seconds.
     */
    exposureTime: Foundation.NSNumber
    /**
     * The version of the EXIF header that was used to generate the metadata for the image.
     */
    exifVersion: Swift.String
    /**
     * The version of GPS Info IFD header that was used to generate the metadata for the image.
     */
    exifgpsVersion: Swift.String
    /**
     * Indicates if the image file has an alpha channel.
     */
    hasAlphaChannel: Foundation.NSNumber
    /**
     * A value that indicates if the camera used red-eye reduction when capturing the image.
     */
    redEyeOn: Foundation.NSNumber
    /**
     * The metering mode.
     */
    meteringMode: Swift.String
    /**
     * The smallest F number of the lens.
     */
    maxAperture: Foundation.NSNumber
    /**
     * The focal length of the lens, divided by the diameter of the aperture when the camera captured the image.
     */
    fNumber: Foundation.NSNumber
    /**
     * The class of the program the camera used to set exposure when capturing the image.
     */
    exposureProgram: Swift.String
    /**
     * The time that the lens was open during exposure, in a string, such as "1/250 seconds".
     */
    exposureTimeString: Swift.String
    /**
     * A publishable string that provides a synopsis of the contents of the item.
     */
    headline: Swift.String
    /**
     * Instructions that concern the use of the item, such as an embargo or warning.
     */
    instructions: Swift.String
    /**
     * The thoroughfare, such as a street name, associated with the location for the item according to guidelines the provider establishes.
     */
    thoroughfare: Swift.String
    /**
     * The sublocation, such as a street number, for the item according to guidelines the provider establishes.
     */
    subThoroughfare: Swift.String
    /**
     * The postal code for the item according to guidelines the provider establishes.
     */
    postalCode: Swift.String
    /**
     * The city of the item’s origin according to guidelines that the provider establishes.
     */
    city: Swift.String
    /**
     * The province or state of origin according to guidelines the provider establishes.
     */
    stateOrProvince: Swift.String
    /**
     * The full, publishable name of the country or region in which the intellectual property of the item was created, according to guidelines the provider establishes.
     */
    country: Swift.String
    /**
     * The fully formatted address of the item, received from MapKit.
     */
    fullyFormattedAddress: Swift.String
    /**
     * The altitude of the item in meters above sea level, expressed using the WGS84 datum.
     */
    altitude: Foundation.NSNumber
    /**
     * The latitude of the item, in degrees north of the equator, expressed using the WGS84 datum.
     */
    latitude: Foundation.NSNumber
    /**
     * The longitude of the item, in degrees east of the prime meridian, expressed using the WGS84 datum. 
     */
    longitude: Foundation.NSNumber
    /**
     * The speed of the item, in kilometers per hour.
     */
    speed: Foundation.NSNumber
    /**
     * The timestamp on the item.
     */
    timestamp: Foundation.Date
    /**
     * The direction of the item's image in degrees from true north.
     */
    imageDirection: Foundation.NSNumber
    /**
     * The name of the location or point of interest associated with the item. 
     */
    namedLocation: Swift.String
    /**
     * The direction of travel of the item in degrees from true north.
     */
    gpsTrack: Foundation.NSNumber
    /**
     * The status of the GPS receiver.
     */
    gpsStatus: Swift.String
    /**
     * The measurement precision mode in use by the GPS receiver.
     */
    gpsMeasureMode: Swift.String
    /**
     * The GPS dilution of precision value.
     */
    gpsdop: Foundation.NSNumber
    /**
     * The geodetic data that the GPS receiver uses.
     */
    gpsMapDatum: Swift.String
    /**
     * The latitude of the destination point.
     */
    gpsDestLatitude: Foundation.NSNumber
    /**
     * The longitude of the destination point.
     */
    gpsDestLongitude: Foundation.NSNumber
    /**
     * The bearing to the destination point.
     */
    gpsDestBearing: Foundation.NSNumber
    /**
     * The distance to the destination point.
     */
    gpsDestDistance: Foundation.NSNumber
    /**
     * The location finding method that the GPS receiver uses.
     */
    gpsProcessingMethod: Swift.String
    /**
     * Information about the GPS area.
     */
    gpsAreaInformation: Swift.String
    /**
     * The date and time related to the GPS value.
     */
    gpsDateStamp: Foundation.Date
    /**
     * The differential correction applied to the GPS receiver.
     */
    gpsDifferental: Foundation.NSNumber
}