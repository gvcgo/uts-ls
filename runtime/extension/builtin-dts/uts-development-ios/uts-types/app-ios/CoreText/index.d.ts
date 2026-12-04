export * from "./sfntVariationHeader"
export * from "./sfntVariationAxis"
export * from "./sfntNameRecord"
export * from "./sfntNameHeader"
export * from "./sfntInstance"
export * from "./sfntFontRunFeature"
export * from "./sfntFontFeatureSetting"
export * from "./sfntFontDescriptor"
export * from "./sfntFeatureName"
export * from "./sfntFeatureHeader"
export * from "./sfntDirectoryEntry"
export * from "./sfntDirectory"
export * from "./sfntDescriptorHeader"
export * from "./sfntCMapSubHeader"
export * from "./sfntCMapHeader"
export * from "./sfntCMapExtendedSubHeader"
export * from "./sfntCMapEncoding"
export * from "./TrakTableEntry"
export * from "./TrakTableData"
export * from "./TrakTable"
export * from "./STXHeader"
export * from "./STXEntryZero"
export * from "./STXEntryTwo"
export * from "./STXEntryOne"
export * from "./STHeader"
export * from "./STEntryZero"
export * from "./STEntryTwo"
export * from "./STEntryOne"
export * from "./STClassTable"
export * from "./SFNTLookupVectorHeader"
export * from "./SFNTLookupTrimmedArrayHeader"
export * from "./SFNTLookupTable"
export * from "./SFNTLookupSingleHeader"
export * from "./SFNTLookupSingle"
export * from "./SFNTLookupSegmentHeader"
export * from "./SFNTLookupSegment"
export * from "./SFNTLookupFormatSpecificHeader"
export * from "./SFNTLookupBinarySearchHeader"
export * from "./SFNTLookupArrayHeader"
export * from "./ROTAHeader"
export * from "./ROTAGlyphEntry"
export * from "./PropTable"
export * from "./PropLookupSingle"
export * from "./PropLookupSegment"
export * from "./OpbdTable"
export * from "./OpbdSideValues"
export * from "./MorxTable"
export * from "./MorxSubtable"
export * from "./MorxSpecificSubtable"
export * from "./MorxRearrangementSubtable"
export * from "./MorxLigatureSubtable"
export * from "./MorxInsertionSubtable"
export * from "./MorxContextualSubtable"
export * from "./MorxChain"
export * from "./MortTable"
export * from "./MortSwashSubtable"
export * from "./MortSubtable"
export * from "./MortSpecificSubtable"
export * from "./MortRearrangementSubtable"
export * from "./MortLigatureSubtable"
export * from "./MortInsertionSubtable"
export * from "./MortFeatureEntry"
export * from "./MortContextualSubtable"
export * from "./MortChain"
export * from "./LtagTable"
export * from "./LtagStringRange"
export * from "./LcarCaretTable"
export * from "./LcarCaretClassEntry"
export * from "./KerxTableHeader"
export * from "./KerxSubtableHeader"
export * from "./KerxStateHeader"
export * from "./KerxStateEntry"
export * from "./KerxSimpleArrayHeader"
export * from "./KerxOrderedListHeader"
export * from "./KerxOrderedListEntry"
export * from "./KerxKerningPair"
export * from "./KerxIndexArrayHeader"
export * from "./KerxFormatSpecificHeader"
export * from "./KerxCoordinateAction"
export * from "./KerxControlPointHeader"
export * from "./KerxControlPointEntry"
export * from "./KerxControlPointAction"
export * from "./KerxAnchorPointAction"
export * from "./KernVersion0SubtableHeader"
export * from "./KernVersion0Header"
export * from "./KernTableHeader"
export * from "./KernSubtableHeader"
export * from "./KernStateHeader"
export * from "./KernStateEntry"
export * from "./KernSimpleArrayHeader"
export * from "./KernOrderedListHeader"
export * from "./KernOrderedListEntry"
export * from "./KernOffsetTable"
export * from "./KernKerningPair"
export * from "./KernIndexArrayHeader"
export * from "./KernFormatSpecificHeader"
export * from "./JustWidthDeltaGroup"
export * from "./JustWidthDeltaEntry"
export * from "./JustTable"
export * from "./JustPostcompTable"
export * from "./JustPCGlyphRepeatAddAction"
export * from "./JustPCDuctilityAction"
export * from "./JustPCDecompositionAction"
export * from "./JustPCConditionalAddAction"
export * from "./JustPCActionSubrecord"
export * from "./JustPCAction"
export * from "./JustDirectionTable"
export * from "./FontVariation"
export * from "./CTWritingDirection"
export * from "./CTUnderlineStyleModifiers"
export * from "./CTUnderlineStyle"
export * from "./CTTypesetter"
export * from "./CTTextTab"
export * from "./CTTextAlignment"
export * from "./CTRunStatus"
export * from "./CTRunDelegateCallbacks"
export * from "./CTRunDelegate"
export * from "./CTRun"
export * from "./CTRubyPosition"
export * from "./CTRubyOverhang"
export * from "./CTRubyAnnotation"
export * from "./CTRubyAlignment"
export * from "./CTParagraphStyleSpecifier"
export * from "./CTParagraphStyleSetting"
export * from "./CTParagraphStyle"
export * from "./CTMutableFontCollection"
export * from "./CTLineTruncationType"
export * from "./CTLineBreakMode"
export * from "./CTLineBoundsOptions"
export * from "./CTLine"
export * from "./CTGlyphInfo"
export * from "./CTFramesetter"
export * from "./CTFrameProgression"
export * from "./CTFramePathFillRule"
export * from "./CTFrame"
export * from "./CTFontUIFontType"
export * from "./CTFontTableOptions"
export * from "./CTFontSymbolicTraits"
export * from "./CTFontStylisticClass"
export * from "./CTFontOrientation"
export * from "./CTFontOptions"
export * from "./CTFontManagerScope"
export * from "./CTFontManagerError"
export * from "./CTFontManagerAutoActivationSetting"
export * from "./CTFontFormat"
export * from "./CTFontDescriptorMatchingState"
export * from "./CTFontDescriptor"
export * from "./CTFontCollectionCopyOptions"
export * from "./CTFontCollection"
export * from "./CTFont"
export * from "./CTCharacterCollection"
export * from "./BslnTable"
export * from "./BslnFormatUnion"
export * from "./BslnFormat3Part"
export * from "./BslnFormat2Part"
export * from "./BslnFormat1Part"
export * from "./BslnFormat0Part"
export * from "./AnkrTable"
export * from "./AnchorPointTable"
export * from "./AnchorPoint"
export * from "./ALMXHeader"
export * from "./ALMXGlyphEntry"

import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreText from 'CoreText';
import * as CoreFoundation from 'CoreFoundation';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCollectionCopyFontAttribute(param1: CoreText.CTFontCollection, param2: CoreFoundation.CFString, param3: CoreText.CTFontCollectionCopyOptions): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCollectionCopyFontAttributes(param1: CoreText.CTFontCollection, param2: CoreFoundation.CFSet, param3: CoreText.CTFontCollectionCopyOptions): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCollectionCreateCopyWithFontDescriptors(param1: CoreText.CTFontCollection, param2: CoreFoundation.CFArray, param3: CoreFoundation.CFDictionary): CoreText.CTFontCollection;
/**
 * @paramLabel _
 */
export function CTFontCollectionCreateFromAvailableFonts(param1: CoreFoundation.CFDictionary): CoreText.CTFontCollection;
/**
 * @paramLabel _
 */
export function CTFontCollectionCreateMatchingFontDescriptors(param1: CoreText.CTFontCollection): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCollectionCreateMatchingFontDescriptorsSortedWithCallback(param1: CoreText.CTFontCollection, param2: (param0: [CoreText.CTFontDescriptor, CoreText.CTFontDescriptor, Swift.UnsafeMutableRawPointer])=> CoreFoundation.CFComparisonResult, param3: Swift.UnsafeMutableRawPointer): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCollectionCreateMatchingFontDescriptorsWithOptions(param1: CoreText.CTFontCollection, param2: CoreFoundation.CFDictionary): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCollectionCreateWithFontDescriptors(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFDictionary): CoreText.CTFontCollection;
export function CTFontCollectionGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyAttribute(param1: CoreText.CTFont, param2: CoreFoundation.CFString): AnyObject;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyAvailableTables(param1: CoreText.CTFont, param2: CoreText.CTFontTableOptions): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFontCopyCharacterSet(param1: CoreText.CTFont): CoreFoundation.CFCharacterSet;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyDefaultCascadeListForLanguages(param1: CoreText.CTFont, param2: CoreFoundation.CFArray): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFontCopyDisplayName(param1: CoreText.CTFont): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CTFontCopyFamilyName(param1: CoreText.CTFont): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CTFontCopyFeatureSettings(param1: CoreText.CTFont): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFontCopyFeatures(param1: CoreText.CTFont): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFontCopyFontDescriptor(param1: CoreText.CTFont): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 */
export function CTFontCopyFullName(param1: CoreText.CTFont): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyGraphicsFont(param1: CoreText.CTFont, param2: Swift.UnsafeMutablePointer): CoreGraphics.CGFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyLocalizedName(param1: CoreText.CTFont, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyName(param1: CoreText.CTFont, param2: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyNameForGlyph(param1: CoreText.CTFont, param2: Swift.UInt16): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CTFontCopyPostScriptName(param1: CoreText.CTFont): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CTFontCopySupportedLanguages(param1: CoreText.CTFont): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCopyTable(param1: CoreText.CTFont, param2: Swift.UInt32, param3: CoreText.CTFontTableOptions): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function CTFontCopyTraits(param1: CoreText.CTFont): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 */
export function CTFontCopyVariation(param1: CoreText.CTFont): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 */
export function CTFontCopyVariationAxes(param1: CoreText.CTFont): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateCopyWithAttributes(param1: CoreText.CTFont, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>, param4: CoreText.CTFontDescriptor): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateCopyWithFamily(param1: CoreText.CTFont, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>, param4: CoreFoundation.CFString): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateCopyWithSymbolicTraits(param1: CoreText.CTFont, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>, param4: CoreText.CTFontSymbolicTraits, param5: CoreText.CTFontSymbolicTraits): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateForString(param1: CoreText.CTFont, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateForStringWithLanguage(param1: CoreText.CTFont, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange, param4: CoreFoundation.CFString): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreatePathForGlyph(param1: CoreText.CTFont, param2: Swift.UInt16, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>): CoreGraphics.CGPath;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateUIFontForLanguage(param1: CoreText.CTFontUIFontType, param2: CoreGraphics.CGFloat, param3: CoreFoundation.CFString): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateWithFontDescriptor(param1: CoreText.CTFontDescriptor, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateWithFontDescriptorAndOptions(param1: CoreText.CTFontDescriptor, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>, param4: CoreText.CTFontOptions): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateWithGraphicsFont(param1: CoreGraphics.CGFont, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>, param4: CoreText.CTFontDescriptor): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateWithName(param1: CoreFoundation.CFString, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontCreateWithNameAndOptions(param1: CoreFoundation.CFString, param2: CoreGraphics.CGFloat, param3: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>, param4: CoreText.CTFontOptions): CoreText.CTFont;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCopyAttribute(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFString): AnyObject;
/**
 * @paramLabel _
 */
export function CTFontDescriptorCopyAttributes(param1: CoreText.CTFontDescriptor): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCopyLocalizedAttribute(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer): AnyObject;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateCopyWithAttributes(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFDictionary): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateCopyWithFamily(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFString): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateCopyWithFeature(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFNumber, param3: CoreFoundation.CFNumber): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateCopyWithSymbolicTraits(param1: CoreText.CTFontDescriptor, param2: CoreText.CTFontSymbolicTraits, param3: CoreText.CTFontSymbolicTraits): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateCopyWithVariation(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFNumber, param3: CoreGraphics.CGFloat): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateMatchingFontDescriptor(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFSet): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateMatchingFontDescriptors(param1: CoreText.CTFontDescriptor, param2: CoreFoundation.CFSet): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFontDescriptorCreateWithAttributes(param1: CoreFoundation.CFDictionary): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorCreateWithNameAndSize(param1: CoreFoundation.CFString, param2: CoreGraphics.CGFloat): CoreText.CTFontDescriptor;
export function CTFontDescriptorGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDescriptorMatchFontDescriptorsWithProgressHandler(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFSet, param3: (param0: [CoreText.CTFontDescriptorMatchingState, CoreFoundation.CFDictionary])=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontDrawGlyphs(param1: CoreText.CTFont, param2: Swift.UnsafePointer<Swift.UInt16>, param3: Swift.UnsafePointer<CoreFoundation.CGPoint>, param4: Swift.Int, param5: CoreGraphics.CGContext): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontGetAdvancesForGlyphs(param1: CoreText.CTFont, param2: CoreText.CTFontOrientation, param3: Swift.UnsafePointer<Swift.UInt16>, param4: Swift.UnsafeMutablePointer<CoreFoundation.CGSize>, param5: Swift.Int): Swift.Double;
/**
 * @paramLabel _
 */
export function CTFontGetAscent(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CTFontGetBoundingBox(param1: CoreText.CTFont): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontGetBoundingRectsForGlyphs(param1: CoreText.CTFont, param2: CoreText.CTFontOrientation, param3: Swift.UnsafePointer<Swift.UInt16>, param4: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, param5: Swift.Int): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function CTFontGetCapHeight(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CTFontGetDescent(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CTFontGetGlyphCount(param1: CoreText.CTFont): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontGetGlyphWithName(param1: CoreText.CTFont, param2: CoreFoundation.CFString): Swift.UInt16;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontGetGlyphsForCharacters(param1: CoreText.CTFont, param2: Swift.UnsafePointer<Swift.UInt16>, param3: Swift.UnsafeMutablePointer<Swift.UInt16>, param4: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 */
export function CTFontGetLeading(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontGetLigatureCaretPositions(param1: CoreText.CTFont, param2: Swift.UInt16, param3: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, param4: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function CTFontGetMatrix(param1: CoreText.CTFont): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontGetOpticalBoundsForGlyphs(param1: CoreText.CTFont, param2: Swift.UnsafePointer<Swift.UInt16>, param3: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, param4: Swift.Int, param5: Swift.UInt): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function CTFontGetSize(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CTFontGetSlantAngle(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CTFontGetStringEncoding(param1: CoreText.CTFont): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CTFontGetSymbolicTraits(param1: CoreText.CTFont): CoreText.CTFontSymbolicTraits;
export function CTFontGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CTFontGetUnderlinePosition(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CTFontGetUnderlineThickness(param1: CoreText.CTFont): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CTFontGetUnitsPerEm(param1: CoreText.CTFont): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontGetVerticalTranslationsForGlyphs(param1: CoreText.CTFont, param2: Swift.UnsafePointer<Swift.UInt16>, param3: Swift.UnsafeMutablePointer<CoreFoundation.CGSize>, param4: Swift.Int): void;
/**
 * @paramLabel _
 */
export function CTFontGetXHeight(param1: CoreText.CTFont): CoreGraphics.CGFloat;
export function CTFontManagerCopyAvailableFontFamilyNames(): CoreFoundation.CFArray;
export function CTFontManagerCopyAvailablePostScriptNames(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerCopyRegisteredFontDescriptors(param1: CoreText.CTFontManagerScope, param2: Swift.Bool): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFontManagerCreateFontDescriptorFromData(param1: CoreFoundation.CFData): CoreText.CTFontDescriptor;
/**
 * @paramLabel _
 */
export function CTFontManagerCreateFontDescriptorsFromData(param1: CoreFoundation.CFData): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFontManagerCreateFontDescriptorsFromURL(param1: CoreFoundation.CFURL): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerRegisterFontDescriptors(param1: CoreFoundation.CFArray, param2: CoreText.CTFontManagerScope, param3: Swift.Bool, param4: (param0: [CoreFoundation.CFArray, Swift.Bool])=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerRegisterFontURLs(param1: CoreFoundation.CFArray, param2: CoreText.CTFontManagerScope, param3: Swift.Bool, param4: (param0: [CoreFoundation.CFArray, Swift.Bool])=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerRegisterFontsForURL(param1: CoreFoundation.CFURL, param2: CoreText.CTFontManagerScope, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerRegisterFontsForURLs(param1: CoreFoundation.CFArray, param2: CoreText.CTFontManagerScope, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerRegisterFontsWithAssetNames(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFBundle, param3: CoreText.CTFontManagerScope, param4: Swift.Bool, param5: (param0: [CoreFoundation.CFArray, Swift.Bool])=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerRegisterGraphicsFont(param1: CoreGraphics.CGFont, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerRequestFonts(param1: CoreFoundation.CFArray, param2: (param0: (CoreFoundation.CFArray))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerUnregisterFontDescriptors(param1: CoreFoundation.CFArray, param2: CoreText.CTFontManagerScope, param3: (param0: [CoreFoundation.CFArray, Swift.Bool])=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerUnregisterFontURLs(param1: CoreFoundation.CFArray, param2: CoreText.CTFontManagerScope, param3: (param0: [CoreFoundation.CFArray, Swift.Bool])=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerUnregisterFontsForURL(param1: CoreFoundation.CFURL, param2: CoreText.CTFontManagerScope, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerUnregisterFontsForURLs(param1: CoreFoundation.CFArray, param2: CoreText.CTFontManagerScope, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFontManagerUnregisterGraphicsFont(param1: CoreGraphics.CGFont, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTFrameDraw(param1: CoreText.CTFrame, param2: CoreGraphics.CGContext): void;
/**
 * @paramLabel _
 */
export function CTFrameGetFrameAttributes(param1: CoreText.CTFrame): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFrameGetLineOrigins(param1: CoreText.CTFrame, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>): void;
/**
 * @paramLabel _
 */
export function CTFrameGetLines(param1: CoreText.CTFrame): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CTFrameGetPath(param1: CoreText.CTFrame): CoreGraphics.CGPath;
/**
 * @paramLabel _
 */
export function CTFrameGetStringRange(param1: CoreText.CTFrame): CoreFoundation.CFRange;
export function CTFrameGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CTFrameGetVisibleStringRange(param1: CoreText.CTFrame): CoreFoundation.CFRange;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFramesetterCreateFrame(param1: CoreText.CTFramesetter, param2: CoreFoundation.CFRange, param3: CoreGraphics.CGPath, param4: CoreFoundation.CFDictionary): CoreText.CTFrame;
/**
 * @paramLabel _
 */
export function CTFramesetterCreateWithAttributedString(param1: CoreFoundation.CFAttributedString): CoreText.CTFramesetter;
/**
 * @paramLabel _
 */
export function CTFramesetterCreateWithTypesetter(param1: CoreText.CTTypesetter): CoreText.CTFramesetter;
export function CTFramesetterGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CTFramesetterGetTypesetter(param1: CoreText.CTFramesetter): CoreText.CTTypesetter;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTFramesetterSuggestFrameSizeWithConstraints(param1: CoreText.CTFramesetter, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFDictionary, param4: CoreFoundation.CGSize, param5: Swift.UnsafeMutablePointer<CoreFoundation.CFRange>): CoreFoundation.CGSize;
export function CTGetCoreTextVersion(): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTGlyphInfoCreateWithCharacterIdentifier(param1: Swift.UInt16, param2: CoreText.CTCharacterCollection, param3: CoreFoundation.CFString): CoreText.CTGlyphInfo;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTGlyphInfoCreateWithGlyph(param1: Swift.UInt16, param2: CoreText.CTFont, param3: CoreFoundation.CFString): CoreText.CTGlyphInfo;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTGlyphInfoCreateWithGlyphName(param1: CoreFoundation.CFString, param2: CoreText.CTFont, param3: CoreFoundation.CFString): CoreText.CTGlyphInfo;
/**
 * @paramLabel _
 */
export function CTGlyphInfoGetCharacterCollection(param1: CoreText.CTGlyphInfo): CoreText.CTCharacterCollection;
/**
 * @paramLabel _
 */
export function CTGlyphInfoGetCharacterIdentifier(param1: CoreText.CTGlyphInfo): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CTGlyphInfoGetGlyph(param1: CoreText.CTGlyphInfo): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CTGlyphInfoGetGlyphName(param1: CoreText.CTGlyphInfo): CoreFoundation.CFString;
export function CTGlyphInfoGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineCreateJustifiedLine(param1: CoreText.CTLine, param2: CoreGraphics.CGFloat, param3: Swift.Double): CoreText.CTLine;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineCreateTruncatedLine(param1: CoreText.CTLine, param2: Swift.Double, param3: CoreText.CTLineTruncationType, param4: CoreText.CTLine): CoreText.CTLine;
/**
 * @paramLabel _
 */
export function CTLineCreateWithAttributedString(param1: CoreFoundation.CFAttributedString): CoreText.CTLine;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineDraw(param1: CoreText.CTLine, param2: CoreGraphics.CGContext): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineEnumerateCaretOffsets(param1: CoreText.CTLine, param2: (param0: [Swift.Double, Swift.Int, Swift.Bool, Swift.UnsafeMutablePointer<Swift.Bool>])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineGetBoundsWithOptions(param1: CoreText.CTLine, param2: CoreText.CTLineBoundsOptions): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function CTLineGetGlyphCount(param1: CoreText.CTLine): Swift.Int;
/**
 * @paramLabel _
 */
export function CTLineGetGlyphRuns(param1: CoreText.CTLine): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineGetImageBounds(param1: CoreText.CTLine, param2: CoreGraphics.CGContext): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineGetOffsetForStringIndex(param1: CoreText.CTLine, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineGetPenOffsetForFlush(param1: CoreText.CTLine, param2: CoreGraphics.CGFloat, param3: Swift.Double): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineGetStringIndexForPosition(param1: CoreText.CTLine, param2: CoreFoundation.CGPoint): Swift.Int;
/**
 * @paramLabel _
 */
export function CTLineGetStringRange(param1: CoreText.CTLine): CoreFoundation.CFRange;
/**
 * @paramLabel _
 */
export function CTLineGetTrailingWhitespaceWidth(param1: CoreText.CTLine): Swift.Double;
export function CTLineGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTLineGetTypographicBounds(param1: CoreText.CTLine, param2: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, param3: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, param4: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTParagraphStyleCreate(param1: Swift.UnsafePointer<CoreText.CTParagraphStyleSetting>, param2: Swift.Int): CoreText.CTParagraphStyle;
/**
 * @paramLabel _
 */
export function CTParagraphStyleCreateCopy(param1: CoreText.CTParagraphStyle): CoreText.CTParagraphStyle;
export function CTParagraphStyleGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTParagraphStyleGetValueForSpecifier(param1: CoreText.CTParagraphStyle, param2: CoreText.CTParagraphStyleSpecifier, param3: Swift.Int, param4: Swift.UnsafeMutableRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRubyAnnotationCreate(param1: CoreText.CTRubyAlignment, param2: CoreText.CTRubyOverhang, param3: CoreGraphics.CGFloat, param4: Swift.UnsafeMutablePointer): CoreText.CTRubyAnnotation;
/**
 * @paramLabel _
 */
export function CTRubyAnnotationCreateCopy(param1: CoreText.CTRubyAnnotation): CoreText.CTRubyAnnotation;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRubyAnnotationCreateWithAttributes(param1: CoreText.CTRubyAlignment, param2: CoreText.CTRubyOverhang, param3: CoreText.CTRubyPosition, param4: CoreFoundation.CFString, param5: CoreFoundation.CFDictionary): CoreText.CTRubyAnnotation;
/**
 * @paramLabel _
 */
export function CTRubyAnnotationGetAlignment(param1: CoreText.CTRubyAnnotation): CoreText.CTRubyAlignment;
/**
 * @paramLabel _
 */
export function CTRubyAnnotationGetOverhang(param1: CoreText.CTRubyAnnotation): CoreText.CTRubyOverhang;
/**
 * @paramLabel _
 */
export function CTRubyAnnotationGetSizeFactor(param1: CoreText.CTRubyAnnotation): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTRubyAnnotationGetTextForPosition(param1: CoreText.CTRubyAnnotation, param2: CoreText.CTRubyPosition): CoreFoundation.CFString;
export function CTRubyAnnotationGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunDelegateCreate(param1: Swift.UnsafePointer<CoreText.CTRunDelegateCallbacks>, param2: Swift.UnsafeMutableRawPointer): CoreText.CTRunDelegate;
/**
 * @paramLabel _
 */
export function CTRunDelegateGetRefCon(param1: CoreText.CTRunDelegate): Swift.UnsafeMutableRawPointer;
export function CTRunDelegateGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunDraw(param1: CoreText.CTRun, param2: CoreGraphics.CGContext, param3: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunGetAdvances(param1: CoreText.CTRun, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<CoreFoundation.CGSize>): void;
/**
 * @paramLabel _
 */
export function CTRunGetAdvancesPtr(param1: CoreText.CTRun): Swift.UnsafePointer<CoreFoundation.CGSize>;
/**
 * @paramLabel _
 */
export function CTRunGetAttributes(param1: CoreText.CTRun): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunGetBaseAdvancesAndOrigins(param1: CoreText.CTRun, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<CoreFoundation.CGSize>, param4: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>): void;
/**
 * @paramLabel _
 */
export function CTRunGetGlyphCount(param1: CoreText.CTRun): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunGetGlyphs(param1: CoreText.CTRun, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UInt16>): void;
/**
 * @paramLabel _
 */
export function CTRunGetGlyphsPtr(param1: CoreText.CTRun): Swift.UnsafePointer<Swift.UInt16>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunGetImageBounds(param1: CoreText.CTRun, param2: CoreGraphics.CGContext, param3: CoreFoundation.CFRange): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunGetPositions(param1: CoreText.CTRun, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>): void;
/**
 * @paramLabel _
 */
export function CTRunGetPositionsPtr(param1: CoreText.CTRun): Swift.UnsafePointer<CoreFoundation.CGPoint>;
/**
 * @paramLabel _
 */
export function CTRunGetStatus(param1: CoreText.CTRun): CoreText.CTRunStatus;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunGetStringIndices(param1: CoreText.CTRun, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.Int>): void;
/**
 * @paramLabel _
 */
export function CTRunGetStringIndicesPtr(param1: CoreText.CTRun): Swift.UnsafePointer<Swift.Int>;
/**
 * @paramLabel _
 */
export function CTRunGetStringRange(param1: CoreText.CTRun): CoreFoundation.CFRange;
/**
 * @paramLabel _
 */
export function CTRunGetTextMatrix(param1: CoreText.CTRun): CoreFoundation.CGAffineTransform;
export function CTRunGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTRunGetTypographicBounds(param1: CoreText.CTRun, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, param4: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, param5: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTTextTabCreate(param1: CoreText.CTTextAlignment, param2: Swift.Double, param3: CoreFoundation.CFDictionary): CoreText.CTTextTab;
/**
 * @paramLabel _
 */
export function CTTextTabGetAlignment(param1: CoreText.CTTextTab): CoreText.CTTextAlignment;
/**
 * @paramLabel _
 */
export function CTTextTabGetLocation(param1: CoreText.CTTextTab): Swift.Double;
/**
 * @paramLabel _
 */
export function CTTextTabGetOptions(param1: CoreText.CTTextTab): CoreFoundation.CFDictionary;
export function CTTextTabGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTTypesetterCreateLine(param1: CoreText.CTTypesetter, param2: CoreFoundation.CFRange): CoreText.CTLine;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTTypesetterCreateLineWithOffset(param1: CoreText.CTTypesetter, param2: CoreFoundation.CFRange, param3: Swift.Double): CoreText.CTLine;
/**
 * @paramLabel _
 */
export function CTTypesetterCreateWithAttributedString(param1: CoreFoundation.CFAttributedString): CoreText.CTTypesetter;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CTTypesetterCreateWithAttributedStringAndOptions(param1: CoreFoundation.CFAttributedString, param2: CoreFoundation.CFDictionary): CoreText.CTTypesetter;
export function CTTypesetterGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTTypesetterSuggestClusterBreak(param1: CoreText.CTTypesetter, param2: Swift.Int, param3: Swift.Double): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTTypesetterSuggestClusterBreakWithOffset(param1: CoreText.CTTypesetter, param2: Swift.Int, param3: Swift.Double, param4: Swift.Double): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTTypesetterSuggestLineBreak(param1: CoreText.CTTypesetter, param2: Swift.Int, param3: Swift.Double): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CTTypesetterSuggestLineBreakWithOffset(param1: CoreText.CTTypesetter, param2: Swift.Int, param3: Swift.Double, param4: Swift.Double): Swift.Int;
export var cmapFontTableTag: Swift.Int
export var descriptorFontTableTag: Swift.Int
export var featureFontTableTag: Swift.Int
export var kANKRCurrentVersion: Swift.Int
export var kAbbrevSquaredLigaturesOffSelector: Swift.Int
export var kAbbrevSquaredLigaturesOnSelector: Swift.Int
export var kAllCapsSelector: Swift.Int
export var kAllLowerCaseSelector: Swift.Int
export var kAllTypeFeaturesOffSelector: Swift.Int
export var kAllTypeFeaturesOnSelector: Swift.Int
export var kAllTypographicFeaturesType: Swift.Int
export var kAltHalfWidthTextSelector: Swift.Int
export var kAltProportionalTextSelector: Swift.Int
export var kAlternateHorizKanaOffSelector: Swift.Int
export var kAlternateHorizKanaOnSelector: Swift.Int
export var kAlternateKanaType: Swift.Int
export var kAlternateVertKanaOffSelector: Swift.Int
export var kAlternateVertKanaOnSelector: Swift.Int
export var kAnnotationType: Swift.Int
export var kAsteriskToMultiplyOffSelector: Swift.Int
export var kAsteriskToMultiplyOnSelector: Swift.Int
export var kBSLNControlPointFormatNoMap: Swift.Int
export var kBSLNControlPointFormatWithMap: Swift.Int
export var kBSLNCurrentVersion: Swift.Int
export var kBSLNDistanceFormatNoMap: Swift.Int
export var kBSLNDistanceFormatWithMap: Swift.Int
export var kBSLNHangingBaseline: Swift.Int
export var kBSLNIdeographicCenterBaseline: Swift.Int
export var kBSLNIdeographicHighBaseline: Swift.Int
export var kBSLNIdeographicLowBaseline: Swift.Int
export var kBSLNLastBaseline: Swift.Int
export var kBSLNMathBaseline: Swift.Int
export var kBSLNNoBaseline: Swift.Int
export var kBSLNNoBaselineOverride: Swift.Int
export var kBSLNNumBaselineClasses: Swift.Int
export var kBSLNRomanBaseline: Swift.Int
export var kBSLNTag: Swift.Int
export var kBoxAnnotationSelector: Swift.Int
export var kCJKItalicRomanOffSelector: Swift.Int
export var kCJKItalicRomanOnSelector: Swift.Int
export var kCJKItalicRomanSelector: Swift.Int
export var kCJKRomanSpacingType: Swift.Int
export var kCJKSymbolAltFiveSelector: Swift.Int
export var kCJKSymbolAltFourSelector: Swift.Int
export var kCJKSymbolAltOneSelector: Swift.Int
export var kCJKSymbolAltThreeSelector: Swift.Int
export var kCJKSymbolAltTwoSelector: Swift.Int
export var kCJKSymbolAlternativesType: Swift.Int
export var kCJKVerticalRomanCenteredSelector: Swift.Int
export var kCJKVerticalRomanHBaselineSelector: Swift.Int
export var kCJKVerticalRomanPlacementType: Swift.Int
export var kCTBackgroundColorAttributeName: CoreFoundation.CFString
export var kCTBaselineClassAttributeName: CoreFoundation.CFString
export var kCTBaselineClassHanging: CoreFoundation.CFString
export var kCTBaselineClassIdeographicCentered: CoreFoundation.CFString
export var kCTBaselineClassIdeographicHigh: CoreFoundation.CFString
export var kCTBaselineClassIdeographicLow: CoreFoundation.CFString
export var kCTBaselineClassMath: CoreFoundation.CFString
export var kCTBaselineClassRoman: CoreFoundation.CFString
export var kCTBaselineInfoAttributeName: CoreFoundation.CFString
export var kCTBaselineOffsetAttributeName: CoreFoundation.CFString
export var kCTBaselineOriginalFont: CoreFoundation.CFString
export var kCTBaselineReferenceFont: CoreFoundation.CFString
export var kCTBaselineReferenceInfoAttributeName: CoreFoundation.CFString
export var kCTCharacterShapeAttributeName: CoreFoundation.CFString
export var kCTFontAttributeName: CoreFoundation.CFString
export var kCTFontBaselineAdjustAttribute: CoreFoundation.CFString
export var kCTFontCascadeListAttribute: CoreFoundation.CFString
export var kCTFontCharacterSetAttribute: CoreFoundation.CFString
export var kCTFontClassMaskShift: Swift.Int
export var kCTFontCollectionRemoveDuplicatesOption: CoreFoundation.CFString
export var kCTFontCopyrightNameKey: CoreFoundation.CFString
export var kCTFontDescriptionNameKey: CoreFoundation.CFString
export var kCTFontDescriptorMatchingCurrentAssetSize: CoreFoundation.CFString
export var kCTFontDescriptorMatchingDescriptors: CoreFoundation.CFString
export var kCTFontDescriptorMatchingError: CoreFoundation.CFString
export var kCTFontDescriptorMatchingPercentage: CoreFoundation.CFString
export var kCTFontDescriptorMatchingResult: CoreFoundation.CFString
export var kCTFontDescriptorMatchingSourceDescriptor: CoreFoundation.CFString
export var kCTFontDescriptorMatchingTotalAssetSize: CoreFoundation.CFString
export var kCTFontDescriptorMatchingTotalDownloadedSize: CoreFoundation.CFString
export var kCTFontDesignerNameKey: CoreFoundation.CFString
export var kCTFontDesignerURLNameKey: CoreFoundation.CFString
export var kCTFontDisplayNameAttribute: CoreFoundation.CFString
export var kCTFontDownloadableAttribute: CoreFoundation.CFString
export var kCTFontDownloadedAttribute: CoreFoundation.CFString
export var kCTFontEnabledAttribute: CoreFoundation.CFString
export var kCTFontFamilyNameAttribute: CoreFoundation.CFString
export var kCTFontFamilyNameKey: CoreFoundation.CFString
export var kCTFontFeatureSampleTextKey: CoreFoundation.CFString
export var kCTFontFeatureSelectorDefaultKey: CoreFoundation.CFString
export var kCTFontFeatureSelectorIdentifierKey: CoreFoundation.CFString
export var kCTFontFeatureSelectorNameKey: CoreFoundation.CFString
export var kCTFontFeatureSelectorSettingKey: CoreFoundation.CFString
export var kCTFontFeatureSettingsAttribute: CoreFoundation.CFString
export var kCTFontFeatureTooltipTextKey: CoreFoundation.CFString
export var kCTFontFeatureTypeExclusiveKey: CoreFoundation.CFString
export var kCTFontFeatureTypeIdentifierKey: CoreFoundation.CFString
export var kCTFontFeatureTypeNameKey: CoreFoundation.CFString
export var kCTFontFeatureTypeSelectorsKey: CoreFoundation.CFString
export var kCTFontFeaturesAttribute: CoreFoundation.CFString
export var kCTFontFixedAdvanceAttribute: CoreFoundation.CFString
export var kCTFontFormatAttribute: CoreFoundation.CFString
export var kCTFontFullNameKey: CoreFoundation.CFString
export var kCTFontLanguagesAttribute: CoreFoundation.CFString
export var kCTFontLicenseNameKey: CoreFoundation.CFString
export var kCTFontLicenseURLNameKey: CoreFoundation.CFString
export var kCTFontMacintoshEncodingsAttribute: CoreFoundation.CFString
export var kCTFontManagerErrorDomain: CoreFoundation.CFString
export var kCTFontManagerErrorFontAssetNameKey: CoreFoundation.CFString
export var kCTFontManagerErrorFontDescriptorsKey: CoreFoundation.CFString
export var kCTFontManagerErrorFontURLsKey: CoreFoundation.CFString
export var kCTFontManagerRegisteredFontsChangedNotification: CoreFoundation.CFString
export var kCTFontManufacturerNameKey: CoreFoundation.CFString
export var kCTFontMatrixAttribute: CoreFoundation.CFString
export var kCTFontNameAttribute: CoreFoundation.CFString
export var kCTFontOpenTypeFeatureTag: CoreFoundation.CFString
export var kCTFontOpenTypeFeatureValue: CoreFoundation.CFString
export var kCTFontOpticalSizeAttribute: CoreFoundation.CFString
export var kCTFontOrientationAttribute: CoreFoundation.CFString
export var kCTFontPostScriptCIDNameKey: CoreFoundation.CFString
export var kCTFontPostScriptNameKey: CoreFoundation.CFString
export var kCTFontPriorityAttribute: CoreFoundation.CFString
export var kCTFontPriorityComputer: Swift.Int
export var kCTFontPriorityDynamic: Swift.Int
export var kCTFontPriorityNetwork: Swift.Int
export var kCTFontPriorityProcess: Swift.Int
export var kCTFontPrioritySystem: Swift.Int
export var kCTFontPriorityUser: Swift.Int
export var kCTFontRegistrationScopeAttribute: CoreFoundation.CFString
export var kCTFontRegistrationUserInfoAttribute: CoreFoundation.CFString
export var kCTFontSampleTextNameKey: CoreFoundation.CFString
export var kCTFontSizeAttribute: CoreFoundation.CFString
export var kCTFontSlantTrait: CoreFoundation.CFString
export var kCTFontStyleNameAttribute: CoreFoundation.CFString
export var kCTFontStyleNameKey: CoreFoundation.CFString
export var kCTFontSubFamilyNameKey: CoreFoundation.CFString
export var kCTFontSymbolicTrait: CoreFoundation.CFString
export var kCTFontTableAcnt: Swift.Int
export var kCTFontTableAnkr: Swift.Int
export var kCTFontTableAvar: Swift.Int
export var kCTFontTableBASE: Swift.Int
export var kCTFontTableBdat: Swift.Int
export var kCTFontTableBhed: Swift.Int
export var kCTFontTableBloc: Swift.Int
export var kCTFontTableBsln: Swift.Int
export var kCTFontTableCBDT: Swift.Int
export var kCTFontTableCBLC: Swift.Int
export var kCTFontTableCFF: Swift.Int
export var kCTFontTableCFF2: Swift.Int
export var kCTFontTableCOLR: Swift.Int
export var kCTFontTableCPAL: Swift.Int
export var kCTFontTableCidg: Swift.Int
export var kCTFontTableCmap: Swift.Int
export var kCTFontTableCvar: Swift.Int
export var kCTFontTableCvt: Swift.Int
export var kCTFontTableDSIG: Swift.Int
export var kCTFontTableEBDT: Swift.Int
export var kCTFontTableEBLC: Swift.Int
export var kCTFontTableEBSC: Swift.Int
export var kCTFontTableFdsc: Swift.Int
export var kCTFontTableFeat: Swift.Int
export var kCTFontTableFmtx: Swift.Int
export var kCTFontTableFond: Swift.Int
export var kCTFontTableFpgm: Swift.Int
export var kCTFontTableFvar: Swift.Int
export var kCTFontTableGDEF: Swift.Int
export var kCTFontTableGPOS: Swift.Int
export var kCTFontTableGSUB: Swift.Int
export var kCTFontTableGasp: Swift.Int
export var kCTFontTableGlyf: Swift.Int
export var kCTFontTableGvar: Swift.Int
export var kCTFontTableHVAR: Swift.Int
export var kCTFontTableHdmx: Swift.Int
export var kCTFontTableHead: Swift.Int
export var kCTFontTableHhea: Swift.Int
export var kCTFontTableHmtx: Swift.Int
export var kCTFontTableHsty: Swift.Int
export var kCTFontTableJSTF: Swift.Int
export var kCTFontTableJust: Swift.Int
export var kCTFontTableKern: Swift.Int
export var kCTFontTableKerx: Swift.Int
export var kCTFontTableLTSH: Swift.Int
export var kCTFontTableLcar: Swift.Int
export var kCTFontTableLoca: Swift.Int
export var kCTFontTableLtag: Swift.Int
export var kCTFontTableMATH: Swift.Int
export var kCTFontTableMERG: Swift.Int
export var kCTFontTableMVAR: Swift.Int
export var kCTFontTableMaxp: Swift.Int
export var kCTFontTableMeta: Swift.Int
export var kCTFontTableMort: Swift.Int
export var kCTFontTableMorx: Swift.Int
export var kCTFontTableName: Swift.Int
export var kCTFontTableOS2: Swift.Int
export var kCTFontTableOpbd: Swift.Int
export var kCTFontTablePCLT: Swift.Int
export var kCTFontTablePost: Swift.Int
export var kCTFontTablePrep: Swift.Int
export var kCTFontTableProp: Swift.Int
export var kCTFontTableSTAT: Swift.Int
export var kCTFontTableSVG: Swift.Int
export var kCTFontTableSbit: Swift.Int
export var kCTFontTableSbix: Swift.Int
export var kCTFontTableTrak: Swift.Int
export var kCTFontTableVDMX: Swift.Int
export var kCTFontTableVORG: Swift.Int
export var kCTFontTableVVAR: Swift.Int
export var kCTFontTableVhea: Swift.Int
export var kCTFontTableVmtx: Swift.Int
export var kCTFontTableXref: Swift.Int
export var kCTFontTableZapf: Swift.Int
export var kCTFontTrademarkNameKey: CoreFoundation.CFString
export var kCTFontTraitsAttribute: CoreFoundation.CFString
export var kCTFontURLAttribute: CoreFoundation.CFString
export var kCTFontUniqueNameKey: CoreFoundation.CFString
export var kCTFontVariationAttribute: CoreFoundation.CFString
export var kCTFontVariationAxesAttribute: CoreFoundation.CFString
export var kCTFontVariationAxisDefaultValueKey: CoreFoundation.CFString
export var kCTFontVariationAxisHiddenKey: CoreFoundation.CFString
export var kCTFontVariationAxisIdentifierKey: CoreFoundation.CFString
export var kCTFontVariationAxisMaximumValueKey: CoreFoundation.CFString
export var kCTFontVariationAxisMinimumValueKey: CoreFoundation.CFString
export var kCTFontVariationAxisNameKey: CoreFoundation.CFString
export var kCTFontVendorURLNameKey: CoreFoundation.CFString
export var kCTFontVersionNameKey: CoreFoundation.CFString
export var kCTFontWeightTrait: CoreFoundation.CFString
export var kCTFontWidthTrait: CoreFoundation.CFString
export var kCTForegroundColorAttributeName: CoreFoundation.CFString
export var kCTForegroundColorFromContextAttributeName: CoreFoundation.CFString
export var kCTFrameClippingPathsAttributeName: CoreFoundation.CFString
export var kCTFramePathClippingPathAttributeName: CoreFoundation.CFString
export var kCTFramePathFillRuleAttributeName: CoreFoundation.CFString
export var kCTFramePathWidthAttributeName: CoreFoundation.CFString
export var kCTFrameProgressionAttributeName: CoreFoundation.CFString
export var kCTGlyphInfoAttributeName: CoreFoundation.CFString
export var kCTHorizontalInVerticalFormsAttributeName: CoreFoundation.CFString
export var kCTKernAttributeName: CoreFoundation.CFString
export var kCTLanguageAttributeName: CoreFoundation.CFString
export var kCTLigatureAttributeName: CoreFoundation.CFString
export var kCTParagraphStyleAttributeName: CoreFoundation.CFString
export var kCTRubyAnnotationAttributeName: CoreFoundation.CFString
export var kCTRubyAnnotationScaleToFitAttributeName: CoreFoundation.CFString
export var kCTRubyAnnotationSizeFactorAttributeName: CoreFoundation.CFString
export var kCTRunDelegateAttributeName: CoreFoundation.CFString
export var kCTRunDelegateCurrentVersion: Swift.Int
export var kCTRunDelegateVersion1: Swift.Int
export var kCTStrokeColorAttributeName: CoreFoundation.CFString
export var kCTStrokeWidthAttributeName: CoreFoundation.CFString
export var kCTSuperscriptAttributeName: CoreFoundation.CFString
export var kCTTabColumnTerminatorsAttributeName: CoreFoundation.CFString
export var kCTTrackingAttributeName: CoreFoundation.CFString
export var kCTTypesetterOptionAllowUnboundedLayout: CoreFoundation.CFString
export var kCTTypesetterOptionForcedEmbeddingLevel: CoreFoundation.CFString
export var kCTUnderlineColorAttributeName: CoreFoundation.CFString
export var kCTUnderlineStyleAttributeName: CoreFoundation.CFString
export var kCTVerticalFormsAttributeName: CoreFoundation.CFString
export var kCTWritingDirectionAttributeName: CoreFoundation.CFString
export var kCTWritingDirectionEmbedding: Swift.Int
export var kCTWritingDirectionOverride: Swift.Int
export var kCanonicalCompositionOffSelector: Swift.Int
export var kCanonicalCompositionOnSelector: Swift.Int
export var kCaseSensitiveLayoutOffSelector: Swift.Int
export var kCaseSensitiveLayoutOnSelector: Swift.Int
export var kCaseSensitiveLayoutType: Swift.Int
export var kCaseSensitiveSpacingOffSelector: Swift.Int
export var kCaseSensitiveSpacingOnSelector: Swift.Int
export var kCharacterAlternativesType: Swift.Int
export var kCharacterShapeType: Swift.Int
export var kCircleAnnotationSelector: Swift.Int
export var kCommonLigaturesOffSelector: Swift.Int
export var kCommonLigaturesOnSelector: Swift.Int
export var kCompatibilityCompositionOffSelector: Swift.Int
export var kCompatibilityCompositionOnSelector: Swift.Int
export var kContextualAlternatesOffSelector: Swift.Int
export var kContextualAlternatesOnSelector: Swift.Int
export var kContextualAlternatesType: Swift.Int
export var kContextualLigaturesOffSelector: Swift.Int
export var kContextualLigaturesOnSelector: Swift.Int
export var kContextualSwashAlternatesOffSelector: Swift.Int
export var kContextualSwashAlternatesOnSelector: Swift.Int
export var kCursiveConnectionType: Swift.Int
export var kCursiveSelector: Swift.Int
export var kDecomposeDiacriticsSelector: Swift.Int
export var kDecorativeBordersSelector: Swift.Int
export var kDefaultCJKRomanSelector: Swift.Int
export var kDefaultLowerCaseSelector: Swift.Int
export var kDefaultUpperCaseSelector: Swift.Int
export var kDesignComplexityType: Swift.Int
export var kDesignLevel1Selector: Swift.Int
export var kDesignLevel2Selector: Swift.Int
export var kDesignLevel3Selector: Swift.Int
export var kDesignLevel4Selector: Swift.Int
export var kDesignLevel5Selector: Swift.Int
export var kDiacriticsType: Swift.Int
export var kDiagonalFractionsSelector: Swift.Int
export var kDiamondAnnotationSelector: Swift.Int
export var kDingbatsSelector: Swift.Int
export var kDiphthongLigaturesOffSelector: Swift.Int
export var kDiphthongLigaturesOnSelector: Swift.Int
export var kDisplayTextSelector: Swift.Int
export var kEngravedTextSelector: Swift.Int
export var kExpertCharactersSelector: Swift.Int
export var kExponentsOffSelector: Swift.Int
export var kExponentsOnSelector: Swift.Int
export var kFleuronsSelector: Swift.Int
export var kFontAlbanianLanguage: Swift.Int
export var kFontAmharicLanguage: Swift.Int
export var kFontAmharicScript: Swift.Int
export var kFontArabicLanguage: Swift.Int
export var kFontArabicScript: Swift.Int
export var kFontArmenianLanguage: Swift.Int
export var kFontArmenianScript: Swift.Int
export var kFontAssameseLanguage: Swift.Int
export var kFontAymaraLanguage: Swift.Int
export var kFontAzerbaijanArLanguage: Swift.Int
export var kFontAzerbaijaniLanguage: Swift.Int
export var kFontBasqueLanguage: Swift.Int
export var kFontBengaliLanguage: Swift.Int
export var kFontBengaliScript: Swift.Int
export var kFontBulgarianLanguage: Swift.Int
export var kFontBurmeseLanguage: Swift.Int
export var kFontBurmeseScript: Swift.Int
export var kFontByelorussianLanguage: Swift.Int
export var kFontCatalanLanguage: Swift.Int
export var kFontChewaLanguage: Swift.Int
export var kFontChineseScript: Swift.Int
export var kFontCopyrightName: Swift.Int
export var kFontCroatianLanguage: Swift.Int
export var kFontCustom16BitScript: Swift.Int
export var kFontCustom816BitScript: Swift.Int
export var kFontCustom8BitScript: Swift.Int
export var kFontCustomPlatform: Swift.Int
export var kFontCyrillicScript: Swift.Int
export var kFontCzechLanguage: Swift.Int
export var kFontDanishLanguage: Swift.Int
export var kFontDescriptionName: Swift.Int
export var kFontDesignerName: Swift.Int
export var kFontDesignerURLName: Swift.Int
export var kFontDevanagariScript: Swift.Int
export var kFontDutchLanguage: Swift.Int
export var kFontDzongkhaLanguage: Swift.Int
export var kFontEastEuropeanRomanScript: Swift.Int
export var kFontEnglishLanguage: Swift.Int
export var kFontEsperantoLanguage: Swift.Int
export var kFontEstonianLanguage: Swift.Int
export var kFontEthiopicScript: Swift.Int
export var kFontExtendedArabicScript: Swift.Int
export var kFontFaeroeseLanguage: Swift.Int
export var kFontFamilyName: Swift.Int
export var kFontFarsiLanguage: Swift.Int
export var kFontFinnishLanguage: Swift.Int
export var kFontFlemishLanguage: Swift.Int
export var kFontFrenchLanguage: Swift.Int
export var kFontFullName: Swift.Int
export var kFontGallaLanguage: Swift.Int
export var kFontGeezScript: Swift.Int
export var kFontGeorgianLanguage: Swift.Int
export var kFontGeorgianScript: Swift.Int
export var kFontGermanLanguage: Swift.Int
export var kFontGreekLanguage: Swift.Int
export var kFontGreekScript: Swift.Int
export var kFontGuaraniLanguage: Swift.Int
export var kFontGujaratiLanguage: Swift.Int
export var kFontGujaratiScript: Swift.Int
export var kFontGurmukhiScript: Swift.Int
export var kFontHebrewLanguage: Swift.Int
export var kFontHebrewScript: Swift.Int
export var kFontHindiLanguage: Swift.Int
export var kFontHungarianLanguage: Swift.Int
export var kFontISO10646_1993Semantics: Swift.Int
export var kFontIcelandicLanguage: Swift.Int
export var kFontIndonesianLanguage: Swift.Int
export var kFontIrishLanguage: Swift.Int
export var kFontItalianLanguage: Swift.Int
export var kFontJapaneseLanguage: Swift.Int
export var kFontJapaneseScript: Swift.Int
export var kFontJavaneseRomLanguage: Swift.Int
export var kFontKannadaLanguage: Swift.Int
export var kFontKannadaScript: Swift.Int
export var kFontKashmiriLanguage: Swift.Int
export var kFontKazakhLanguage: Swift.Int
export var kFontKhmerLanguage: Swift.Int
export var kFontKhmerScript: Swift.Int
export var kFontKirghizLanguage: Swift.Int
export var kFontKoreanLanguage: Swift.Int
export var kFontKoreanScript: Swift.Int
export var kFontKurdishLanguage: Swift.Int
export var kFontLaoLanguage: Swift.Int
export var kFontLaotianScript: Swift.Int
export var kFontLappishLanguage: Swift.Int
export var kFontLastReservedName: Swift.Int
export var kFontLatinLanguage: Swift.Int
export var kFontLatvianLanguage: Swift.Int
export var kFontLettishLanguage: Swift.Int
export var kFontLicenseDescriptionName: Swift.Int
export var kFontLicenseInfoURLName: Swift.Int
export var kFontLithuanianLanguage: Swift.Int
export var kFontMacCompatibleFullName: Swift.Int
export var kFontMacedonianLanguage: Swift.Int
export var kFontMacintoshPlatform: Swift.Int
export var kFontMalagasyLanguage: Swift.Int
export var kFontMalayArabicLanguage: Swift.Int
export var kFontMalayRomanLanguage: Swift.Int
export var kFontMalayalamLanguage: Swift.Int
export var kFontMalayalamScript: Swift.Int
export var kFontMalteseLanguage: Swift.Int
export var kFontManufacturerName: Swift.Int
export var kFontMarathiLanguage: Swift.Int
export var kFontMicrosoftPlatform: Swift.Int
export var kFontMicrosoftStandardScript: Swift.Int
export var kFontMicrosoftSymbolScript: Swift.Int
export var kFontMicrosoftUCS4Script: Swift.Int
export var kFontMoldavianLanguage: Swift.Int
export var kFontMongolianCyrLanguage: Swift.Int
export var kFontMongolianLanguage: Swift.Int
export var kFontMongolianScript: Swift.Int
export var kFontNepaliLanguage: Swift.Int
export var kFontNoLanguageCode: Swift.UInt32
export var kFontNoNameCode: Swift.UInt32
export var kFontNoPlatformCode: Swift.UInt32
export var kFontNoScriptCode: Swift.UInt32
export var kFontNorwegianLanguage: Swift.Int
export var kFontOriyaLanguage: Swift.Int
export var kFontOriyaScript: Swift.Int
export var kFontOromoLanguage: Swift.Int
export var kFontPashtoLanguage: Swift.Int
export var kFontPersianLanguage: Swift.Int
export var kFontPolishLanguage: Swift.Int
export var kFontPortugueseLanguage: Swift.Int
export var kFontPostScriptCIDName: Swift.Int
export var kFontPostscriptName: Swift.Int
export var kFontPreferredFamilyName: Swift.Int
export var kFontPreferredSubfamilyName: Swift.Int
export var kFontPunjabiLanguage: Swift.Int
export var kFontQuechuaLanguage: Swift.Int
export var kFontRSymbolScript: Swift.Int
export var kFontReservedPlatform: Swift.Int
export var kFontRomanScript: Swift.Int
export var kFontRomanianLanguage: Swift.Int
export var kFontRuandaLanguage: Swift.Int
export var kFontRundiLanguage: Swift.Int
export var kFontRussian: Swift.Int
export var kFontRussianLanguage: Swift.Int
export var kFontSaamiskLanguage: Swift.Int
export var kFontSampleTextName: Swift.Int
export var kFontSanskritLanguage: Swift.Int
export var kFontSerbianLanguage: Swift.Int
export var kFontSimpChineseLanguage: Swift.Int
export var kFontSimpleChineseScript: Swift.Int
export var kFontSindhiLanguage: Swift.Int
export var kFontSindhiScript: Swift.Int
export var kFontSinhaleseLanguage: Swift.Int
export var kFontSinhaleseScript: Swift.Int
export var kFontSlavicScript: Swift.Int
export var kFontSlovakLanguage: Swift.Int
export var kFontSlovenianLanguage: Swift.Int
export var kFontSomaliLanguage: Swift.Int
export var kFontSpanishLanguage: Swift.Int
export var kFontStyleName: Swift.Int
export var kFontSundaneseRomLanguage: Swift.Int
export var kFontSwahiliLanguage: Swift.Int
export var kFontSwedishLanguage: Swift.Int
export var kFontTagalogLanguage: Swift.Int
export var kFontTajikiLanguage: Swift.Int
export var kFontTamilLanguage: Swift.Int
export var kFontTamilScript: Swift.Int
export var kFontTatarLanguage: Swift.Int
export var kFontTeluguLanguage: Swift.Int
export var kFontTeluguScript: Swift.Int
export var kFontThaiLanguage: Swift.Int
export var kFontThaiScript: Swift.Int
export var kFontTibetanLanguage: Swift.Int
export var kFontTibetanScript: Swift.Int
export var kFontTigrinyaLanguage: Swift.Int
export var kFontTradChineseLanguage: Swift.Int
export var kFontTrademarkName: Swift.Int
export var kFontTraditionalChineseScript: Swift.Int
export var kFontTurkishLanguage: Swift.Int
export var kFontTurkmenLanguage: Swift.Int
export var kFontUighurLanguage: Swift.Int
export var kFontUkrainianLanguage: Swift.Int
export var kFontUnicodeDefaultSemantics: Swift.Int
export var kFontUnicodePlatform: Swift.Int
export var kFontUnicodeV1_1Semantics: Swift.Int
export var kFontUnicodeV2_0BMPOnlySemantics: Swift.Int
export var kFontUnicodeV2_0FullCoverageSemantics: Swift.Int
export var kFontUnicodeV4_0VariationSequenceSemantics: Swift.Int
export var kFontUnicode_FullRepertoire: Swift.Int
export var kFontUninterpretedScript: Swift.Int
export var kFontUniqueName: Swift.Int
export var kFontUrduLanguage: Swift.Int
export var kFontUzbekLanguage: Swift.Int
export var kFontVendorURLName: Swift.Int
export var kFontVersionName: Swift.Int
export var kFontVietnameseLanguage: Swift.Int
export var kFontVietnameseScript: Swift.Int
export var kFontWelshLanguage: Swift.Int
export var kFontYiddishLanguage: Swift.Int
export var kFormInterrobangOffSelector: Swift.Int
export var kFormInterrobangOnSelector: Swift.Int
export var kFractionsType: Swift.Int
export var kFullWidthCJKRomanSelector: Swift.Int
export var kFullWidthIdeographsSelector: Swift.Int
export var kFullWidthKanaSelector: Swift.Int
export var kHalfWidthCJKRomanSelector: Swift.Int
export var kHalfWidthIdeographsSelector: Swift.Int
export var kHalfWidthTextSelector: Swift.Int
export var kHanjaToHangulAltOneSelector: Swift.Int
export var kHanjaToHangulAltThreeSelector: Swift.Int
export var kHanjaToHangulAltTwoSelector: Swift.Int
export var kHanjaToHangulSelector: Swift.Int
export var kHideDiacriticsSelector: Swift.Int
export var kHiraganaToKatakanaSelector: Swift.Int
export var kHistoricalLigaturesOffSelector: Swift.Int
export var kHistoricalLigaturesOnSelector: Swift.Int
export var kHojoCharactersSelector: Swift.Int
export var kHyphenToEnDashOffSelector: Swift.Int
export var kHyphenToEnDashOnSelector: Swift.Int
export var kHyphenToMinusOffSelector: Swift.Int
export var kHyphenToMinusOnSelector: Swift.Int
export var kHyphensToEmDashOffSelector: Swift.Int
export var kHyphensToEmDashOnSelector: Swift.Int
export var kIdeographicAltFiveSelector: Swift.Int
export var kIdeographicAltFourSelector: Swift.Int
export var kIdeographicAltOneSelector: Swift.Int
export var kIdeographicAltThreeSelector: Swift.Int
export var kIdeographicAltTwoSelector: Swift.Int
export var kIdeographicAlternativesType: Swift.Int
export var kIdeographicSpacingType: Swift.Int
export var kIlluminatedCapsSelector: Swift.Int
export var kInequalityLigaturesOffSelector: Swift.Int
export var kInequalityLigaturesOnSelector: Swift.Int
export var kInferiorsSelector: Swift.Int
export var kInitialCapsAndSmallCapsSelector: Swift.Int
export var kInitialCapsSelector: Swift.Int
export var kInternationalSymbolsSelector: Swift.Int
export var kInvertedBoxAnnotationSelector: Swift.Int
export var kInvertedCircleAnnotationSelector: Swift.Int
export var kInvertedRoundedBoxAnnotationSelector: Swift.Int
export var kItalicCJKRomanType: Swift.Int
export var kJIS1978CharactersSelector: Swift.Int
export var kJIS1983CharactersSelector: Swift.Int
export var kJIS1990CharactersSelector: Swift.Int
export var kJIS2004CharactersSelector: Swift.Int
export var kJUSTCurrentVersion: Swift.Int
export var kJUSTKashidaPriority: Swift.Int
export var kJUSTLetterPriority: Swift.Int
export var kJUSTNullPriority: Swift.Int
export var kJUSTOverrideLimits: Swift.Int
export var kJUSTOverridePriority: Swift.Int
export var kJUSTOverrideUnlimited: Swift.Int
export var kJUSTPriorityCount: Swift.Int
export var kJUSTPriorityMask: Swift.Int
export var kJUSTSpacePriority: Swift.Int
export var kJUSTStandardFormat: Swift.Int
export var kJUSTTag: Swift.Int
export var kJUSTUnlimited: Swift.Int
export var kJUSTnoGlyphcode: Swift.Int
export var kJUSTpcConditionalAddAction: Swift.Int
export var kJUSTpcDecompositionAction: Swift.Int
export var kJUSTpcDuctilityAction: Swift.Int
export var kJUSTpcGlyphRepeatAddAction: Swift.Int
export var kJUSTpcGlyphStretchAction: Swift.Int
export var kJUSTpcUnconditionalAddAction: Swift.Int
export var kKERNCrossStream: Swift.Int
export var kKERNCrossStreamResetNote: Swift.Int
export var kKERNCurrentVersion: Swift.Int
export var kKERNFormatMask: Swift.Int
export var kKERNIndexArray: Swift.Int
export var kKERNLineEndKerning: Swift.Int
export var kKERNLineStart: Swift.Int
export var kKERNNoCrossKerning: Swift.Int
export var kKERNNoStakeNote: Swift.Int
export var kKERNNotApplied: Swift.Int
export var kKERNNotesRequested: Swift.Int
export var kKERNOrderedList: Swift.Int
export var kKERNResetCrossStream: Swift.Int
export var kKERNSimpleArray: Swift.Int
export var kKERNStateTable: Swift.Int
export var kKERNTag: Swift.Int
export var kKERNUnusedBits: Swift.Int
export var kKERNVariation: Swift.Int
export var kKERNVertical: Swift.Int
export var kKERXActionOffsetMask: Swift.UInt32
export var kKERXActionTypeAnchorPoints: Swift.UInt32
export var kKERXActionTypeControlPoints: Swift.UInt32
export var kKERXActionTypeCoordinates: Swift.UInt32
export var kKERXActionTypeMask: Swift.UInt32
export var kKERXControlPoint: Swift.Int
export var kKERXCrossStream: Swift.Int
export var kKERXCrossStreamResetNote: Swift.Int
export var kKERXCurrentVersion: Swift.Int
export var kKERXDescending: Swift.Int
export var kKERXFormatMask: Swift.Int
export var kKERXIndexArray: Swift.Int
export var kKERXLineEndKerning: Swift.Int
export var kKERXLineStart: Swift.Int
export var kKERXNoCrossKerning: Swift.Int
export var kKERXNoStakeNote: Swift.Int
export var kKERXNotApplied: Swift.Int
export var kKERXNotesRequested: Swift.Int
export var kKERXOrderedList: Swift.Int
export var kKERXResetCrossStream: Swift.Int
export var kKERXSimpleArray: Swift.Int
export var kKERXStateTable: Swift.Int
export var kKERXTag: Swift.Int
export var kKERXUnusedBits: Swift.Int
export var kKERXUnusedFlags: Swift.UInt32
export var kKERXValuesAreLong: Swift.Int
export var kKERXVariation: Swift.Int
export var kKERXVertical: Swift.Int
export var kKanaSpacingType: Swift.Int
export var kKanaToRomanizationSelector: Swift.Int
export var kKatakanaToHiraganaSelector: Swift.Int
export var kLCARCtlPointFormat: Swift.Int
export var kLCARCurrentVersion: Swift.Int
export var kLCARLinearFormat: Swift.Int
export var kLCARTag: Swift.Int
export var kLTAGCurrentVersion: Swift.Int
export var kLanguageTagType: Swift.Int
export var kLastFeatureType: Swift.Int
export var kLetterCaseType: Swift.Int
export var kLigaturesType: Swift.Int
export var kLineFinalSwashesOffSelector: Swift.Int
export var kLineFinalSwashesOnSelector: Swift.Int
export var kLineInitialSwashesOffSelector: Swift.Int
export var kLineInitialSwashesOnSelector: Swift.Int
export var kLinguisticRearrangementOffSelector: Swift.Int
export var kLinguisticRearrangementOnSelector: Swift.Int
export var kLinguisticRearrangementType: Swift.Int
export var kLogosOffSelector: Swift.Int
export var kLogosOnSelector: Swift.Int
export var kLowerCaseNumbersSelector: Swift.Int
export var kLowerCasePetiteCapsSelector: Swift.Int
export var kLowerCaseSmallCapsSelector: Swift.Int
export var kLowerCaseType: Swift.Int
export var kMORTContextualType: Swift.Int
export var kMORTCoverDescending: Swift.Int
export var kMORTCoverIgnoreVertical: Swift.Int
export var kMORTCoverTypeMask: Swift.Int
export var kMORTCoverVertical: Swift.Int
export var kMORTCurrInsertBefore: Swift.Int
export var kMORTCurrInsertCountMask: Swift.Int
export var kMORTCurrInsertCountShift: Swift.Int
export var kMORTCurrInsertKashidaLike: Swift.Int
export var kMORTCurrJustTableCountMask: Swift.Int
export var kMORTCurrJustTableCountShift: Swift.Int
export var kMORTCurrentVersion: Swift.Int
export var kMORTDoInsertionsBefore: Swift.Int
export var kMORTInsertionType: Swift.Int
export var kMORTInsertionsCountMask: Swift.Int
export var kMORTIsSplitVowelPiece: Swift.Int
export var kMORTLigFormOffsetMask: Swift.Int
export var kMORTLigFormOffsetShift: Swift.Int
export var kMORTLigLastAction: Swift.Int
export var kMORTLigStoreLigature: Swift.Int
export var kMORTLigatureType: Swift.Int
export var kMORTMarkInsertBefore: Swift.Int
export var kMORTMarkInsertCountMask: Swift.Int
export var kMORTMarkInsertCountShift: Swift.Int
export var kMORTMarkInsertKashidaLike: Swift.Int
export var kMORTMarkJustTableCountMask: Swift.Int
export var kMORTMarkJustTableCountShift: Swift.Int
export var kMORTRearrangementType: Swift.Int
export var kMORTSwashType: Swift.Int
export var kMORTTag: Swift.Int
export var kMORTraCDx: Swift.Int
export var kMORTraCDxA: Swift.Int
export var kMORTraCDxAB: Swift.Int
export var kMORTraCDxBA: Swift.Int
export var kMORTraDCx: Swift.Int
export var kMORTraDCxA: Swift.Int
export var kMORTraDCxAB: Swift.Int
export var kMORTraDCxBA: Swift.Int
export var kMORTraDx: Swift.Int
export var kMORTraDxA: Swift.Int
export var kMORTraDxAB: Swift.Int
export var kMORTraDxBA: Swift.Int
export var kMORTraNoAction: Swift.Int
export var kMORTraxA: Swift.Int
export var kMORTraxAB: Swift.Int
export var kMORTraxBA: Swift.Int
export var kMORXCoverDescending: Swift.Int
export var kMORXCoverIgnoreVertical: Swift.Int
export var kMORXCoverLogicalOrder: Swift.Int
export var kMORXCoverTypeMask: Swift.Int
export var kMORXCoverVertical: Swift.Int
export var kMORXCurrentVersion: Swift.Int
export var kMORXTag: Swift.Int
export var kMathSymbolsSelector: Swift.Int
export var kMathematicalExtrasType: Swift.Int
export var kMathematicalGreekOffSelector: Swift.Int
export var kMathematicalGreekOnSelector: Swift.Int
export var kMonospacedNumbersSelector: Swift.Int
export var kMonospacedTextSelector: Swift.Int
export var kNLCCharactersSelector: Swift.Int
export var kNoAlternatesSelector: Swift.Int
export var kNoAnnotationSelector: Swift.Int
export var kNoCJKItalicRomanSelector: Swift.Int
export var kNoCJKSymbolAlternativesSelector: Swift.Int
export var kNoFractionsSelector: Swift.Int
export var kNoIdeographicAlternativesSelector: Swift.Int
export var kNoOrnamentsSelector: Swift.Int
export var kNoRubyKanaSelector: Swift.Int
export var kNoStyleOptionsSelector: Swift.Int
export var kNoStylisticAlternatesSelector: Swift.Int
export var kNoTransliterationSelector: Swift.Int
export var kNonFinalSwashesOffSelector: Swift.Int
export var kNonFinalSwashesOnSelector: Swift.Int
export var kNormalPositionSelector: Swift.Int
export var kNumberCaseType: Swift.Int
export var kNumberSpacingType: Swift.Int
export var kOPBDControlPointFormat: Swift.Int
export var kOPBDCurrentVersion: Swift.Int
export var kOPBDDistanceFormat: Swift.Int
export var kOPBDTag: Swift.Int
export var kOrdinalsSelector: Swift.Int
export var kOrnamentSetsType: Swift.Int
export var kOverlappingCharactersType: Swift.Int
export var kPROPALDirectionClass: Swift.Int
export var kPROPANDirectionClass: Swift.Int
export var kPROPBNDirectionClass: Swift.Int
export var kPROPCSDirectionClass: Swift.Int
export var kPROPCanHangLTMask: Swift.Int
export var kPROPCanHangRBMask: Swift.Int
export var kPROPCurrentVersion: Swift.Int
export var kPROPDirectionMask: Swift.Int
export var kPROPENDirectionClass: Swift.Int
export var kPROPESDirectionClass: Swift.Int
export var kPROPETDirectionClass: Swift.Int
export var kPROPIsFloaterMask: Swift.Int
export var kPROPLDirectionClass: Swift.Int
export var kPROPLREDirectionClass: Swift.Int
export var kPROPLRODirectionClass: Swift.Int
export var kPROPNSMDirectionClass: Swift.Int
export var kPROPNumDirectionClasses: Swift.Int
export var kPROPONDirectionClass: Swift.Int
export var kPROPPDFDirectionClass: Swift.Int
export var kPROPPSDirectionClass: Swift.Int
export var kPROPPairOffsetMask: Swift.Int
export var kPROPPairOffsetShift: Swift.Int
export var kPROPPairOffsetSign: Swift.Int
export var kPROPRDirectionClass: Swift.Int
export var kPROPRLEDirectionClass: Swift.Int
export var kPROPRLODirectionClass: Swift.Int
export var kPROPRightConnectMask: Swift.Int
export var kPROPSDirectionClass: Swift.Int
export var kPROPSENDirectionClass: Swift.Int
export var kPROPTag: Swift.Int
export var kPROPUseRLPairMask: Swift.Int
export var kPROPWSDirectionClass: Swift.Int
export var kPROPZeroReserved: Swift.Int
export var kParenthesisAnnotationSelector: Swift.Int
export var kPartiallyConnectedSelector: Swift.Int
export var kPeriodAnnotationSelector: Swift.Int
export var kPeriodsToEllipsisOffSelector: Swift.Int
export var kPeriodsToEllipsisOnSelector: Swift.Int
export var kPiCharactersSelector: Swift.Int
export var kPreventOverlapOffSelector: Swift.Int
export var kPreventOverlapOnSelector: Swift.Int
export var kProportionalCJKRomanSelector: Swift.Int
export var kProportionalIdeographsSelector: Swift.Int
export var kProportionalKanaSelector: Swift.Int
export var kProportionalNumbersSelector: Swift.Int
export var kProportionalTextSelector: Swift.Int
export var kQuarterWidthNumbersSelector: Swift.Int
export var kQuarterWidthTextSelector: Swift.Int
export var kRareLigaturesOffSelector: Swift.Int
export var kRareLigaturesOnSelector: Swift.Int
export var kRebusPicturesOffSelector: Swift.Int
export var kRebusPicturesOnSelector: Swift.Int
export var kRequiredLigaturesOffSelector: Swift.Int
export var kRequiredLigaturesOnSelector: Swift.Int
export var kRomanNumeralAnnotationSelector: Swift.Int
export var kRomanizationToHiraganaSelector: Swift.Int
export var kRomanizationToKatakanaSelector: Swift.Int
export var kRoundedBoxAnnotationSelector: Swift.Int
export var kRubyKanaOffSelector: Swift.Int
export var kRubyKanaOnSelector: Swift.Int
export var kRubyKanaSelector: Swift.Int
export var kRubyKanaType: Swift.Int
export var kSFNTLookupSegmentArray: Swift.Int
export var kSFNTLookupSegmentSingle: Swift.Int
export var kSFNTLookupSimpleArray: Swift.Int
export var kSFNTLookupSingleTable: Swift.Int
export var kSFNTLookupTrimmedArray: Swift.Int
export var kSFNTLookupVector: Swift.Int
export var kSTClassDeletedGlyph: Swift.Int
export var kSTClassEndOfLine: Swift.Int
export var kSTClassEndOfText: Swift.Int
export var kSTClassOutOfBounds: Swift.Int
export var kSTKCrossStreamReset: Swift.Int
export var kSTLigActionMask: Swift.Int
export var kSTMarkEnd: Swift.Int
export var kSTNoAdvance: Swift.Int
export var kSTRearrVerbMask: Swift.Int
export var kSTSetMark: Swift.Int
export var kSTXHasLigAction: Swift.Int
export var kScientificInferiorsSelector: Swift.Int
export var kShowDiacriticsSelector: Swift.Int
export var kSimplifiedCharactersSelector: Swift.Int
export var kSlashToDivideOffSelector: Swift.Int
export var kSlashToDivideOnSelector: Swift.Int
export var kSlashedZeroOffSelector: Swift.Int
export var kSlashedZeroOnSelector: Swift.Int
export var kSmallCapsSelector: Swift.Int
export var kSmartQuotesOffSelector: Swift.Int
export var kSmartQuotesOnSelector: Swift.Int
export var kSmartSwashType: Swift.Int
export var kSquaredLigaturesOffSelector: Swift.Int
export var kSquaredLigaturesOnSelector: Swift.Int
export var kStyleOptionsType: Swift.Int
export var kStylisticAltEightOffSelector: Swift.Int
export var kStylisticAltEightOnSelector: Swift.Int
export var kStylisticAltEighteenOffSelector: Swift.Int
export var kStylisticAltEighteenOnSelector: Swift.Int
export var kStylisticAltElevenOffSelector: Swift.Int
export var kStylisticAltElevenOnSelector: Swift.Int
export var kStylisticAltFifteenOffSelector: Swift.Int
export var kStylisticAltFifteenOnSelector: Swift.Int
export var kStylisticAltFiveOffSelector: Swift.Int
export var kStylisticAltFiveOnSelector: Swift.Int
export var kStylisticAltFourOffSelector: Swift.Int
export var kStylisticAltFourOnSelector: Swift.Int
export var kStylisticAltFourteenOffSelector: Swift.Int
export var kStylisticAltFourteenOnSelector: Swift.Int
export var kStylisticAltNineOffSelector: Swift.Int
export var kStylisticAltNineOnSelector: Swift.Int
export var kStylisticAltNineteenOffSelector: Swift.Int
export var kStylisticAltNineteenOnSelector: Swift.Int
export var kStylisticAltOneOffSelector: Swift.Int
export var kStylisticAltOneOnSelector: Swift.Int
export var kStylisticAltSevenOffSelector: Swift.Int
export var kStylisticAltSevenOnSelector: Swift.Int
export var kStylisticAltSeventeenOffSelector: Swift.Int
export var kStylisticAltSeventeenOnSelector: Swift.Int
export var kStylisticAltSixOffSelector: Swift.Int
export var kStylisticAltSixOnSelector: Swift.Int
export var kStylisticAltSixteenOffSelector: Swift.Int
export var kStylisticAltSixteenOnSelector: Swift.Int
export var kStylisticAltTenOffSelector: Swift.Int
export var kStylisticAltTenOnSelector: Swift.Int
export var kStylisticAltThirteenOffSelector: Swift.Int
export var kStylisticAltThirteenOnSelector: Swift.Int
export var kStylisticAltThreeOffSelector: Swift.Int
export var kStylisticAltThreeOnSelector: Swift.Int
export var kStylisticAltTwelveOffSelector: Swift.Int
export var kStylisticAltTwelveOnSelector: Swift.Int
export var kStylisticAltTwentyOffSelector: Swift.Int
export var kStylisticAltTwentyOnSelector: Swift.Int
export var kStylisticAltTwoOffSelector: Swift.Int
export var kStylisticAltTwoOnSelector: Swift.Int
export var kStylisticAlternativesType: Swift.Int
export var kSubstituteVerticalFormsOffSelector: Swift.Int
export var kSubstituteVerticalFormsOnSelector: Swift.Int
export var kSuperiorsSelector: Swift.Int
export var kSwashAlternatesOffSelector: Swift.Int
export var kSwashAlternatesOnSelector: Swift.Int
export var kSymbolLigaturesOffSelector: Swift.Int
export var kSymbolLigaturesOnSelector: Swift.Int
export var kTRAKCurrentVersion: Swift.Int
export var kTRAKTag: Swift.Int
export var kTRAKUniformFormat: Swift.Int
export var kTallCapsSelector: Swift.Int
export var kTextSpacingType: Swift.Int
export var kThirdWidthNumbersSelector: Swift.Int
export var kThirdWidthTextSelector: Swift.Int
export var kTitlingCapsSelector: Swift.Int
export var kTraditionalAltFiveSelector: Swift.Int
export var kTraditionalAltFourSelector: Swift.Int
export var kTraditionalAltOneSelector: Swift.Int
export var kTraditionalAltThreeSelector: Swift.Int
export var kTraditionalAltTwoSelector: Swift.Int
export var kTraditionalCharactersSelector: Swift.Int
export var kTraditionalNamesCharactersSelector: Swift.Int
export var kTranscodingCompositionOffSelector: Swift.Int
export var kTranscodingCompositionOnSelector: Swift.Int
export var kTransliterationType: Swift.Int
export var kTypographicExtrasType: Swift.Int
export var kUnconnectedSelector: Swift.Int
export var kUnicodeDecompositionType: Swift.Int
export var kUpperAndLowerCaseSelector: Swift.Int
export var kUpperCaseNumbersSelector: Swift.Int
export var kUpperCasePetiteCapsSelector: Swift.Int
export var kUpperCaseSmallCapsSelector: Swift.Int
export var kUpperCaseType: Swift.Int
export var kVerticalFractionsSelector: Swift.Int
export var kVerticalPositionType: Swift.Int
export var kVerticalSubstitutionType: Swift.Int
export var kWordFinalSwashesOffSelector: Swift.Int
export var kWordFinalSwashesOnSelector: Swift.Int
export var kWordInitialSwashesOffSelector: Swift.Int
export var kWordInitialSwashesOnSelector: Swift.Int
export var nameFontTableTag: Swift.Int
export var nonGlyphID: Swift.Int
export var os2FontTableTag: Swift.Int
export var sizeof_sfntCMapEncoding: Swift.Int
export var sizeof_sfntCMapExtendedSubHeader: Swift.Int
export var sizeof_sfntCMapHeader: Swift.Int
export var sizeof_sfntCMapSubHeader: Swift.Int
export var sizeof_sfntDescriptorHeader: Swift.Int
export var sizeof_sfntDirectory: Swift.Int
export var sizeof_sfntInstance: Swift.Int
export var sizeof_sfntNameHeader: Swift.Int
export var sizeof_sfntNameRecord: Swift.Int
export var sizeof_sfntVariationAxis: Swift.Int
export var sizeof_sfntVariationHeader: Swift.Int
export var variationFontTableTag: Swift.Int
export var ATSFONTREF_DEFINED: Swift.Int32
export var kCTVersionNumber10_10: Swift.Int32
export var kCTVersionNumber10_11: Swift.Int32
export var kCTVersionNumber10_12: Swift.Int32
export var kCTVersionNumber10_13: Swift.Int32
export var kCTVersionNumber10_14: Swift.Int32
export var kCTVersionNumber10_15: Swift.Int32
export var kCTVersionNumber10_5: Swift.Int32
export var kCTVersionNumber10_5_2: Swift.Int32
export var kCTVersionNumber10_5_3: Swift.Int32
export var kCTVersionNumber10_5_5: Swift.Int32
export var kCTVersionNumber10_6: Swift.Int32
export var kCTVersionNumber10_7: Swift.Int32
export var kCTVersionNumber10_8: Swift.Int32
export var kCTVersionNumber10_9: Swift.Int32
export var kCTVersionNumber11_0: Swift.Int32