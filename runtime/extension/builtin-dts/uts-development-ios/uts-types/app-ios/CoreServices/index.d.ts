import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 */
export function UTTypeConformsTo(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function UTTypeCopyAllTagsWithClass(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 */
export function UTTypeCopyDeclaration(param1: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFDictionary>;
/**
 * @paramLabel _
 */
export function UTTypeCopyDeclaringBundleURL(param1: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFURL>;
/**
 * @paramLabel _
 */
export function UTTypeCopyDescription(param1: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function UTTypeCopyPreferredTagWithClass(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function UTTypeCreateAllIdentifiersForTag(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function UTTypeCreatePreferredIdentifierForTag(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function UTTypeEqual(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 */
export function UTTypeIsDeclared(param1: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 */
export function UTTypeIsDynamic(param1: CoreFoundation.CFString): Swift.Bool;
export var kUTExportedTypeDeclarationsKey: CoreFoundation.CFString
export var kUTImportedTypeDeclarationsKey: CoreFoundation.CFString
export var kUTTagClassFilenameExtension: CoreFoundation.CFString
export var kUTTagClassMIMEType: CoreFoundation.CFString
export var kUTType3DContent: CoreFoundation.CFString
export var kUTTypeAVIMovie: CoreFoundation.CFString
export var kUTTypeAliasFile: CoreFoundation.CFString
export var kUTTypeAliasRecord: CoreFoundation.CFString
export var kUTTypeAppleICNS: CoreFoundation.CFString
export var kUTTypeAppleProtectedMPEG4Audio: CoreFoundation.CFString
export var kUTTypeAppleProtectedMPEG4Video: CoreFoundation.CFString
export var kUTTypeAppleScript: CoreFoundation.CFString
export var kUTTypeApplication: CoreFoundation.CFString
export var kUTTypeApplicationBundle: CoreFoundation.CFString
export var kUTTypeApplicationFile: CoreFoundation.CFString
export var kUTTypeArchive: CoreFoundation.CFString
export var kUTTypeAssemblyLanguageSource: CoreFoundation.CFString
export var kUTTypeAudio: CoreFoundation.CFString
export var kUTTypeAudioInterchangeFileFormat: CoreFoundation.CFString
export var kUTTypeAudiovisualContent: CoreFoundation.CFString
export var kUTTypeBMP: CoreFoundation.CFString
export var kUTTypeBinaryPropertyList: CoreFoundation.CFString
export var kUTTypeBookmark: CoreFoundation.CFString
export var kUTTypeBundle: CoreFoundation.CFString
export var kUTTypeBzip2Archive: CoreFoundation.CFString
export var kUTTypeCHeader: CoreFoundation.CFString
export var kUTTypeCPlusPlusHeader: CoreFoundation.CFString
export var kUTTypeCPlusPlusSource: CoreFoundation.CFString
export var kUTTypeCSource: CoreFoundation.CFString
export var kUTTypeCalendarEvent: CoreFoundation.CFString
export var kUTTypeCommaSeparatedText: CoreFoundation.CFString
export var kUTTypeCompositeContent: CoreFoundation.CFString
export var kUTTypeConformsToKey: CoreFoundation.CFString
export var kUTTypeContact: CoreFoundation.CFString
export var kUTTypeContent: CoreFoundation.CFString
export var kUTTypeData: CoreFoundation.CFString
export var kUTTypeDatabase: CoreFoundation.CFString
export var kUTTypeDelimitedText: CoreFoundation.CFString
export var kUTTypeDescriptionKey: CoreFoundation.CFString
export var kUTTypeDirectory: CoreFoundation.CFString
export var kUTTypeDiskImage: CoreFoundation.CFString
export var kUTTypeElectronicPublication: CoreFoundation.CFString
export var kUTTypeEmailMessage: CoreFoundation.CFString
export var kUTTypeExecutable: CoreFoundation.CFString
export var kUTTypeFileURL: CoreFoundation.CFString
export var kUTTypeFlatRTFD: CoreFoundation.CFString
export var kUTTypeFolder: CoreFoundation.CFString
export var kUTTypeFont: CoreFoundation.CFString
export var kUTTypeFramework: CoreFoundation.CFString
export var kUTTypeGIF: CoreFoundation.CFString
export var kUTTypeGNUZipArchive: CoreFoundation.CFString
export var kUTTypeHTML: CoreFoundation.CFString
export var kUTTypeICO: CoreFoundation.CFString
export var kUTTypeIconFileKey: CoreFoundation.CFString
export var kUTTypeIdentifierKey: CoreFoundation.CFString
export var kUTTypeImage: CoreFoundation.CFString
export var kUTTypeInkText: CoreFoundation.CFString
export var kUTTypeInternetLocation: CoreFoundation.CFString
export var kUTTypeItem: CoreFoundation.CFString
export var kUTTypeJPEG: CoreFoundation.CFString
export var kUTTypeJPEG2000: CoreFoundation.CFString
export var kUTTypeJSON: CoreFoundation.CFString
export var kUTTypeJavaArchive: CoreFoundation.CFString
export var kUTTypeJavaClass: CoreFoundation.CFString
export var kUTTypeJavaScript: CoreFoundation.CFString
export var kUTTypeJavaSource: CoreFoundation.CFString
export var kUTTypeLivePhoto: CoreFoundation.CFString
export var kUTTypeLog: CoreFoundation.CFString
export var kUTTypeM3UPlaylist: CoreFoundation.CFString
export var kUTTypeMIDIAudio: CoreFoundation.CFString
export var kUTTypeMP3: CoreFoundation.CFString
export var kUTTypeMPEG: CoreFoundation.CFString
export var kUTTypeMPEG2TransportStream: CoreFoundation.CFString
export var kUTTypeMPEG2Video: CoreFoundation.CFString
export var kUTTypeMPEG4: CoreFoundation.CFString
export var kUTTypeMPEG4Audio: CoreFoundation.CFString
export var kUTTypeMessage: CoreFoundation.CFString
export var kUTTypeMountPoint: CoreFoundation.CFString
export var kUTTypeMovie: CoreFoundation.CFString
export var kUTTypeOSAScript: CoreFoundation.CFString
export var kUTTypeOSAScriptBundle: CoreFoundation.CFString
export var kUTTypeObjectiveCPlusPlusSource: CoreFoundation.CFString
export var kUTTypeObjectiveCSource: CoreFoundation.CFString
export var kUTTypePDF: CoreFoundation.CFString
export var kUTTypePHPScript: CoreFoundation.CFString
export var kUTTypePICT: CoreFoundation.CFString
export var kUTTypePKCS12: CoreFoundation.CFString
export var kUTTypePNG: CoreFoundation.CFString
export var kUTTypePackage: CoreFoundation.CFString
export var kUTTypePerlScript: CoreFoundation.CFString
export var kUTTypePlainText: CoreFoundation.CFString
export var kUTTypePlaylist: CoreFoundation.CFString
export var kUTTypePluginBundle: CoreFoundation.CFString
export var kUTTypePresentation: CoreFoundation.CFString
export var kUTTypePropertyList: CoreFoundation.CFString
export var kUTTypePythonScript: CoreFoundation.CFString
export var kUTTypeQuickLookGenerator: CoreFoundation.CFString
export var kUTTypeQuickTimeImage: CoreFoundation.CFString
export var kUTTypeQuickTimeMovie: CoreFoundation.CFString
export var kUTTypeRTF: CoreFoundation.CFString
export var kUTTypeRTFD: CoreFoundation.CFString
export var kUTTypeRawImage: CoreFoundation.CFString
export var kUTTypeReferenceURLKey: CoreFoundation.CFString
export var kUTTypeResolvable: CoreFoundation.CFString
export var kUTTypeRubyScript: CoreFoundation.CFString
export var kUTTypeScalableVectorGraphics: CoreFoundation.CFString
export var kUTTypeScript: CoreFoundation.CFString
export var kUTTypeShellScript: CoreFoundation.CFString
export var kUTTypeSourceCode: CoreFoundation.CFString
export var kUTTypeSpotlightImporter: CoreFoundation.CFString
export var kUTTypeSpreadsheet: CoreFoundation.CFString
export var kUTTypeSwiftSource: CoreFoundation.CFString
export var kUTTypeSymLink: CoreFoundation.CFString
export var kUTTypeSystemPreferencesPane: CoreFoundation.CFString
export var kUTTypeTIFF: CoreFoundation.CFString
export var kUTTypeTXNTextAndMultimediaData: CoreFoundation.CFString
export var kUTTypeTabSeparatedText: CoreFoundation.CFString
export var kUTTypeTagSpecificationKey: CoreFoundation.CFString
export var kUTTypeText: CoreFoundation.CFString
export var kUTTypeToDoItem: CoreFoundation.CFString
export var kUTTypeURL: CoreFoundation.CFString
export var kUTTypeURLBookmarkData: CoreFoundation.CFString
export var kUTTypeUTF16ExternalPlainText: CoreFoundation.CFString
export var kUTTypeUTF16PlainText: CoreFoundation.CFString
export var kUTTypeUTF8PlainText: CoreFoundation.CFString
export var kUTTypeUTF8TabSeparatedText: CoreFoundation.CFString
export var kUTTypeUnixExecutable: CoreFoundation.CFString
export var kUTTypeVCard: CoreFoundation.CFString
export var kUTTypeVersionKey: CoreFoundation.CFString
export var kUTTypeVideo: CoreFoundation.CFString
export var kUTTypeVolume: CoreFoundation.CFString
export var kUTTypeWaveformAudio: CoreFoundation.CFString
export var kUTTypeWebArchive: CoreFoundation.CFString
export var kUTTypeWindowsExecutable: CoreFoundation.CFString
export var kUTTypeX509Certificate: CoreFoundation.CFString
export var kUTTypeXML: CoreFoundation.CFString
export var kUTTypeXMLPropertyList: CoreFoundation.CFString
export var kUTTypeXPCService: CoreFoundation.CFString
export var kUTTypeZipArchive: CoreFoundation.CFString