import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A set of character glyphs and layout information for drawing text.
 */
export class CGFont{
    /**
     * Returns the Core Foundation type identifier for Core Graphics fonts.
     */
    static typeID: Swift.UInt
    /**
     * Creates a font object corresponding to the font specified by a PostScript or full name.
     * @paramLabel _
     */
    constructor(param1: CoreGraphics.CGDataProvider);
    /**
     * Creates a font object corresponding to the font specified by a PostScript or full name.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * Creates a copy of a font using a variation specification dictionary.
     * @paramLabel withVariations
     */
    copy(withVariations: CoreFoundation.CFDictionary): CoreGraphics.CGFont;
    /**
     * Returns the number of glyphs in a font.
     */
    numberOfGlyphs: Swift.Int
    /**
     * Returns the number of glyph space units per em for the provided font.
     */
    unitsPerEm: Swift.Int32
    /**
     * Obtains the PostScript name of a font.
     */
    postScriptName: CoreFoundation.CFString
    /**
     * Returns the full name associated with a font object.
     */
    fullName: CoreFoundation.CFString
    /**
     * Returns the ascent of a font.
     */
    ascent: Swift.Int32
    /**
     * Returns the descent of a font.
     */
    descent: Swift.Int32
    /**
     * Returns the leading of a font.
     */
    leading: Swift.Int32
    /**
     * Returns the cap height of a font.
     */
    capHeight: Swift.Int32
    /**
     * Returns the x-height of a font.
     */
    xHeight: Swift.Int32
    /**
     * Returns the bounding box of a font.
     */
    fontBBox: CoreFoundation.CGRect
    /**
     * Returns the italic angle of a font.
     */
    italicAngle: CoreGraphics.CGFloat
    /**
     * Returns the thickness of the dominant vertical stems of glyphs in a font.
     */
    stemV: CoreGraphics.CGFloat
    /**
     * Returns an array of the variation axis dictionaries for a font.
     */
    variationAxes: CoreFoundation.CFArray
    /**
     * Returns the variation specification dictionary for a font.
     */
    variations: CoreFoundation.CFDictionary
    /**
     * Gets the advance width of each glyph in the provided array.
     * @paramLabel glyphs
     * @paramLabel count
     * @paramLabel advances
     */
    getGlyphAdvances(glyphs: Swift.UnsafePointer<Swift.UInt16>, count: Swift.Int, advances: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Bool;
    /**
     * Get the bounding box of each glyph in an array.
     * @paramLabel glyphs
     * @paramLabel count
     * @paramLabel bboxes
     */
    getGlyphBBoxes(glyphs: Swift.UnsafePointer<Swift.UInt16>, count: Swift.Int, bboxes: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>): Swift.Bool;
    /**
     * Returns the glyph for the glyph name associated with the specified font object.
     * @paramLabel name
     */
    getGlyphWithGlyphName(name: CoreFoundation.CFString): Swift.UInt16;
    /**
     * Returns the glyph name of the specified glyph in the specified font.
     * @paramLabel for
     */
    name(_for: Swift.UInt16): CoreFoundation.CFString;
    /**
     * Determines whether Core Graphics can create a subset of the font in PostScript format.
     * @paramLabel _
     */
    canCreatePostScriptSubset(param1: CoreGraphics.CGFontPostScriptFormat): Swift.Bool;
    /**
     * Creates a subset of the font in the specified PostScript format.
     * @paramLabel subsetName
     * @paramLabel format
     * @paramLabel glyphs
     * @paramLabel count
     * @paramLabel encoding
     */
    createPostScriptSubset(subsetName: CoreFoundation.CFString, format: CoreGraphics.CGFontPostScriptFormat, glyphs: Swift.UnsafePointer<Swift.UInt16>, count: Swift.Int, encoding: Swift.UnsafePointer<Swift.UInt16>): CoreFoundation.CFData;
    /**
     * Creates a PostScript encoding of a font.
     * @paramLabel encoding
     */
    createPostScriptEncoding(encoding: Swift.UnsafePointer<Swift.UInt16>): CoreFoundation.CFData;
    /**
     * Returns an array of tags that correspond to the font tables for a font.
     */
    tableTags: CoreFoundation.CFArray
    /**
     * Returns the font table that corresponds to the provided tag.
     * @paramLabel for
     */
    table(_for: Swift.UInt32): CoreFoundation.CFData;
    /**
     * The key used to obtain the variation axis name from a variation axis dictionary. The value obtained with this key is a 
 that specifies the name of the variation axis.
     */
    static variationAxisName: CoreFoundation.CFString
    /**
     * The key used to obtain the minimum variation axis value from a variation axis dictionary. The value obtained with this key is a 
 that specifies the minimum value of the variation axis.
     */
    static variationAxisMinValue: CoreFoundation.CFString
    /**
     * The key used to obtain the maximum variation axis value from a variation axis dictionary. The value obtained with this key is a 
 that specifies the maximum value of the variation axis.
     */
    static variationAxisMaxValue: CoreFoundation.CFString
    /**
     * The key used to obtain the default variation axis value from a variation axis dictionary. The value obtained with this key is a 
 that specifies the default value of the variation axis.
     */
    static variationAxisDefaultValue: CoreFoundation.CFString
}