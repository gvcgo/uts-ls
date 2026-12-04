export * from "./MACaptionAppearanceTextEdgeStyle"
export * from "./MACaptionAppearanceFontStyle"
export * from "./MACaptionAppearanceDomain"
export * from "./MACaptionAppearanceDisplayType"
export * from "./MACaptionAppearanceBehavior"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as MediaAccessibility from 'MediaAccessibility';
import * as Swift from 'Swift';

export function MAAudibleMediaCopyPreferredCharacteristics(): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceAddSelectedLanguage(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceCopyBackgroundColor(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): Swift.Unmanaged<CoreGraphics.CGColor>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceCopyFontDescriptorForStyle(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>, param3: MediaAccessibility.MACaptionAppearanceFontStyle): Swift.Unmanaged<CoreText.CTFontDescriptor>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceCopyForegroundColor(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): Swift.Unmanaged<CoreGraphics.CGColor>;
/**
 * @paramLabel _
 */
export function MACaptionAppearanceCopyPreferredCaptioningMediaCharacteristics(param1: MediaAccessibility.MACaptionAppearanceDomain): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 */
export function MACaptionAppearanceCopySelectedLanguages(param1: MediaAccessibility.MACaptionAppearanceDomain): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceCopyWindowColor(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): Swift.Unmanaged<CoreGraphics.CGColor>;
/**
 * @paramLabel _
 */
export function MACaptionAppearanceDidDisplayCaptions(param1: CoreFoundation.CFArray): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceGetBackgroundOpacity(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function MACaptionAppearanceGetDisplayType(param1: MediaAccessibility.MACaptionAppearanceDomain): MediaAccessibility.MACaptionAppearanceDisplayType;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceGetForegroundOpacity(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceGetRelativeCharacterSize(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceGetTextEdgeStyle(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): MediaAccessibility.MACaptionAppearanceTextEdgeStyle;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceGetWindowOpacity(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceGetWindowRoundedCornerRadius(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: Swift.UnsafeMutablePointer<MediaAccessibility.MACaptionAppearanceBehavior>): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MACaptionAppearanceSetDisplayType(param1: MediaAccessibility.MACaptionAppearanceDomain, param2: MediaAccessibility.MACaptionAppearanceDisplayType): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MAImageCaptioningCopyCaption(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer): CoreFoundation.CFString;
export function MAImageCaptioningCopyMetadataTagPath(): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MAImageCaptioningSetCaption(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer): Swift.Bool;
export var MAMediaCharacteristicDescribesMusicAndSoundForAccessibility: CoreFoundation.CFString
export var MAMediaCharacteristicDescribesVideoForAccessibility: CoreFoundation.CFString
export var MAMediaCharacteristicTranscribesSpokenDialogForAccessibility: CoreFoundation.CFString
export var kMAAudibleMediaSettingsChangedNotification: CoreFoundation.CFString
export var kMACaptionAppearanceSettingsChangedNotification: CoreFoundation.CFString