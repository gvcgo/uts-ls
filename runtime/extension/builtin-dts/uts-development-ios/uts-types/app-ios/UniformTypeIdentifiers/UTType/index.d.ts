import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';

/**
 * A structure that represents a type of data to load, send, or receive.
 */
export class UTType{
    /**
     * Creates a new instance by decoding from a decoder.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a new instance by decoding from a decoder.
     * @paramLabel filenameExtension
     * @paramLabel conformingTo
     */
    constructor(filenameExtension: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * Creates a new instance by decoding from a decoder.
     * @paramLabel mimeType
     * @paramLabel conformingTo
     */
    constructor(mimeType: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * The string that represents the type.
     */
    identifier: Swift.String
    /**
     * The preferred filename extension for the type.
     */
    preferredFilenameExtension: Swift.String
    /**
     * The preferred MIME type for the type.
     */
    preferredMIMEType: Swift.String
    /**
     * A localized description of the type.
     */
    localizedDescription: Swift.String
    /**
     * The type’s version, if available.
     */
    version: Swift.Int
    /**
     * The reference URL for the type.
     */
    referenceURL: Foundation.URL
    /**
     * A Boolean value that indicates whether the system generates the type.
     */
    isDynamic: Swift.Bool
    /**
     * A Boolean value that indicates whether the system declares the type.
     */
    isDeclared: Swift.Bool
    /**
     * A Boolean value that indicates whether the type is in the public domain.
     */
    isPublic: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether a type conforms to the type.
     * @paramLabel to
     */
    conforms(to: UniformTypeIdentifiers.UTType): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a type is lower in a hierarchy than the type.
     * @paramLabel of
     */
    isSupertype(of: UniformTypeIdentifiers.UTType): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a type is higher in a hierarchy than the type.
     * @paramLabel of
     */
    isSubtype(of: UniformTypeIdentifiers.UTType): Swift.Bool;
    /**
     * The set of types the type directly or indirectly conforms to.
     */
    supertypes: Swift.Set<UniformTypeIdentifiers.UTType>
    /**
     * Creates a new instance by decoding from a decoder.
     * @paramLabel tag
     * @paramLabel tagClass
     * @paramLabel conformingTo
     */
    constructor(tag: Swift.String, tagClass: UniformTypeIdentifiers.UTTagClass, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * Returns an array of types from the provided tag and tag class.
     * @paramLabel tag
     * @paramLabel tagClass
     * @paramLabel conformingTo
     */
    static types(tag: Swift.String, tagClass: UniformTypeIdentifiers.UTTagClass, conformingTo: UniformTypeIdentifiers.UTType): UniformTypeIdentifiers.UTType[];
    /**
     * The tag specification dictionary of the type.
     */
    tags: 
    /**
     * Creates a new instance by decoding from a decoder.
     * @paramLabel exportedAs
     * @paramLabel conformingTo
     */
    constructor(exportedAs: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * Creates a new instance by decoding from a decoder.
     * @paramLabel importedAs
     * @paramLabel conformingTo
     */
    constructor(importedAs: Swift.String, conformingTo: UniformTypeIdentifiers.UTType);
    /**
     * Hashes the essential components of the type instance by feeding them into a hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value of the type instance.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the tag class.
     */
    description: Swift.String
    /**
     * A textual description of the tag class suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Encodes the value into an encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from a decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * A generic base type for most objects, such as files or directories.
     */
    static item: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents anything containing user-viewable content.
     */
    static content: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a content format supporting mixed embedded content.
     */
    static compositeContent: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a data item that’s mountable as a volume.
     */
    static diskImage: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents any sort of byte stream, including files and in-memory data.
     */
    static data: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a file system directory, including packages and folders.
     */
    static directory: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a resolvable reference, including symbolic links and aliases.
     */
    static resolvable: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a symbolic link.
     */
    static symbolicLink: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an executable.
     */
    static executable: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a volume mount point.
     */
    static mountPoint: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an alias file.
     */
    static aliasFile: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a URL bookmark.
     */
    static urlBookmarkData: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a URL.
     */
    static url: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a URL to a file in the file system.
     */
    static fileURL: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents all text-encoded data, including text with markup.
     */
    static text: UniformTypeIdentifiers.UTType
    /**
     * A type that represents text with no markup and an unspecified encoding.
     */
    static plainText: UniformTypeIdentifiers.UTType
    /**
     * A type that represents plain text encoded as UTF-8.
     */
    static utf8PlainText: UniformTypeIdentifiers.UTType
    /**
     * A type that represents plain text encoded as UTF-16 with an optional bill of materials.
     */
    static utf16ExternalPlainText: UniformTypeIdentifiers.UTType
    /**
     * A type that represents plain text encoded as UTF-16 in native byte order with an optional bill of materials.
     */
    static utf16PlainText: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents text containing delimited values.
     */
    static delimitedText: UniformTypeIdentifiers.UTType
    /**
     * A type that represents text containing comma-separated values.
     */
    static commaSeparatedText: UniformTypeIdentifiers.UTType
    /**
     * A type that represents text containing tab-separated values.
     */
    static tabSeparatedText: UniformTypeIdentifiers.UTType
    /**
     * A type that represents UTF-8–encoded text containing tab-separated values.
     */
    static utf8TabSeparatedText: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Rich Text Format data.
     */
    static rtf: UniformTypeIdentifiers.UTType
    /**
     * A type that represents any version of HTML.
     */
    static html: UniformTypeIdentifiers.UTType
    /**
     * A type that represents generic XML data.
     */
    static xml: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Yet Another Markup Language data.
     */
    static yaml: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents source code of any programming language.
     */
    static sourceCode: UniformTypeIdentifiers.UTType
    /**
     * A type that represents assembly language source code.
     */
    static assemblyLanguageSource: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a C source code file.
     */
    static cSource: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an Objective-C source code file.
     */
    static objectiveCSource: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Swift source code file.
     */
    static swiftSource: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a C++ source code file.
     */
    static cPlusPlusSource: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an Objective-C++ source code file.
     */
    static objectiveCPlusPlusSource: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a C header file.
     */
    static cHeader: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a C++ header file.
     */
    static cPlusPlusHeader: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents any scripting language source.
     */
    static script: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an AppleScript text-based script.
     */
    static appleScript: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an Open Scripting Architecture binary script.
     */
    static osaScript: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an Open Scripting Architecture script bundle.
     */
    static osaScriptBundle: UniformTypeIdentifiers.UTType
    /**
     * A type that represents JavaScript source code.
     */
    static javaScript: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a shell script.
     */
    static shellScript: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Perl script.
     */
    static perlScript: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Python script.
     */
    static pythonScript: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Ruby script.
     */
    static rubyScript: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a PHP script.
     */
    static phpScript: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Makefile.
     */
    static makefile: UniformTypeIdentifiers.UTType
    /**
     * A type that represents JavaScript Object Notation (JSON) data.
     */
    static json: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a property list.
     */
    static propertyList: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an XML property list.
     */
    static xmlPropertyList: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a binary property list.
     */
    static binaryPropertyList: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Adobe Portable Document Format (PDF) documents.
     */
    static pdf: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Rich Text Format Directory documents.
     */
    static rtfd: UniformTypeIdentifiers.UTType
    /**
     * A type that represents flattened Rich Text Format Directory documents.
     */
    static flatRTFD: UniformTypeIdentifiers.UTType
    /**
     * A type that represents WebKit web archive data.
     */
    static webArchive: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents image data.
     */
    static image: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a JPEG image.
     */
    static jpeg: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a TIFF image.
     */
    static tiff: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a GIF image.
     */
    static gif: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a PNG image.
     */
    static png: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Apple icon data.
     */
    static icns: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Windows bitmap image.
     */
    static bmp: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Windows icon data.
     */
    static ico: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a raw image format that you use in digital photography.
     */
    static rawImage: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a scalable vector graphics (SVG) image.
     */
    static svg: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Live Photos.
     */
    static livePhoto: UniformTypeIdentifiers.UTType
    /**
     * A type that represents High Efficiency Image File Format images.
     */
    static heif: UniformTypeIdentifiers.UTType
    /**
     * A type that represents High Efficiency Image Coding images.
     */
    static heic: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a WebP image.
     */
    static webP: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents 3D content.
     */
    static threeDContent: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Universal Scene Description content.
     */
    static usd: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Universal Scene Description Package content.
     */
    static usdz: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Reality Composer file.
     */
    static realityFile: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a SceneKit serialized scene.
     */
    static sceneKitScene: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an augmented reality reference object.
     */
    static arReferenceObject: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents data that contains video content that may or may not also include audio.
     */
    static audiovisualContent: UniformTypeIdentifiers.UTType
    /**
     * A base type representing media formats that may contain both video and audio.
     */
    static movie: UniformTypeIdentifiers.UTType
    /**
     * A type that represents video that doesn’t contain audio.
     */
    static video: UniformTypeIdentifiers.UTType
    /**
     * A type that represents audio that doesn’t contain video.
     */
    static audio: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a QuickTime movie.
     */
    static quickTimeMovie: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an MPEG-1 or MPEG-2 movie.
     */
    static mpeg: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an MPEG-2 video.
     */
    static mpeg2Video: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in MPEG-2 transport stream movie format.
     */
    static mpeg2TransportStream: UniformTypeIdentifiers.UTType
    /**
     * A type that represents MP3 audio.
     */
    static mp3: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an MPEG-4 movie.
     */
    static mpeg4Movie: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an MPEG-4 audio layer file.
     */
    static mpeg4Audio: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in Apple-protected MPEG-4 format.
     */
    static appleProtectedMPEG4Audio: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in Apple-protected MPEG-4 format.
     */
    static appleProtectedMPEG4Video: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in AVI movie format.
     */
    static avi: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in AIFF audio format.
     */
    static aiff: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in Microsoft Waveform Audio File Format.
     */
    static wav: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in MIDI audio format.
     */
    static midi: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a playlist.
     */
    static playlist: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an M3U or M3U8 playlist.
     */
    static m3uPlaylist: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a user-browsable directory.
     */
    static folder: UniformTypeIdentifiers.UTType
    /**
     * A type that represents the root folder of a volume or mount point.
     */
    static volume: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a packaged directory.
     */
    static package: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a directory that conforms to one of the bundle layouts.
     */
    static bundle: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a bundle-based plug-in.
     */
    static pluginBundle: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Spotlight metadata importer bundle.
     */
    static spotlightImporter: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a QuickLook preview generator bundle.
     */
    static quickLookGenerator: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an XPC service bundle.
     */
    static xpcService: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an Apple framework bundle.
     */
    static framework: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a macOS, iOS, iPadOS, watchOS, and tvOS app.
     */
    static application: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a bundled app.
     */
    static applicationBundle: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an app extension.
     */
    static applicationExtension: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a UNIX executable.
     */
    static unixExecutable: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Windows executable.
     */
    static exe: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a System Preferences pane.
     */
    static systemPreferencesPane: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents an archive of files and directories.
     */
    static archive: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a GNU zip archive.
     */
    static gzip: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a bzip2 archive.
     */
    static bz2: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a zip archive.
     */
    static zip: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an Apple archive of files and directories.
     */
    static appleArchive: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a spreadsheet document.
     */
    static spreadsheet: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a presentation document.
     */
    static presentation: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a database store.
     */
    static database: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a message.
     */
    static message: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents contact information.
     */
    static contact: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a vCard file.
     */
    static vCard: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a to-do item.
     */
    static toDoItem: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a calendar event.
     */
    static calendarEvent: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an email message.
     */
    static emailMessage: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents an Apple internet location file.
     */
    static internetLocation: UniformTypeIdentifiers.UTType
    /**
     * A type that represents a Microsoft internet shortcut file.
     */
    static internetShortcut: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents a font.
     */
    static font: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents bookmark data.
     */
    static bookmark: UniformTypeIdentifiers.UTType
    /**
     * A type that represents Public Key Cryptography Standard (PKCS) 12 data.
     */
    static pkcs12: UniformTypeIdentifiers.UTType
    /**
     * A type that represents an X.509 certificate.
     */
    static x509Certificate: UniformTypeIdentifiers.UTType
    /**
     * A type that represents data in the electronic publication (EPUB) format.
     */
    static epub: UniformTypeIdentifiers.UTType
    /**
     * A base type that represents console log data.
     */
    static log: UniformTypeIdentifiers.UTType
}