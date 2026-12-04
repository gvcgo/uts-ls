export * from "./Design"
export * from "./Leading"
export * from "./Width"
export * from "./Weight"
export * from "./TextStyle"

import * as CoreText from 'CoreText';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * An environment-dependent font.
 */
export class Font{
    /**
     * Hashes the essential components of the font by passing them into the given
 
hash function.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hashed value of the font.
     */
    hashValue: Swift.Int
    /**
     * A font with the large title text style.
     */
    static largeTitle: SwiftUI.Font
    /**
     * A font with the title text style.
     */
    static title: SwiftUI.Font
    /**
     * Create a font for second level hierarchical headings.
     */
    static title2: SwiftUI.Font
    /**
     * Create a font for third level hierarchical headings.
     */
    static title3: SwiftUI.Font
    /**
     * A font with the headline text style.
     */
    static headline: SwiftUI.Font
    /**
     * A font with the subheadline text style.
     */
    static subheadline: SwiftUI.Font
    /**
     * A font with the body text style.
     */
    static body: SwiftUI.Font
    /**
     * A font with the callout text style.
     */
    static callout: SwiftUI.Font
    /**
     * A font with the footnote text style.
     */
    static footnote: SwiftUI.Font
    /**
     * A font with the caption text style.
     */
    static caption: SwiftUI.Font
    /**
     * Create a font with the alternate caption text style.
     */
    static caption2: SwiftUI.Font
    /**
     * Specifies a system font to use, along with the style, weight, and any
 
design parameters you want applied to the text.
     * @paramLabel _
     * @paramLabel design
     * @paramLabel weight
     */
    static system(param1: SwiftUI.Font.TextStyle, design: SwiftUI.Font.Design, weight: SwiftUI.Font.Weight): SwiftUI.Font;
    /**
     * Specifies a system font to use, along with the style, weight, and any
 
design parameters you want applied to the text.
     * @paramLabel _
     * @paramLabel design
     */
    static system(param1: SwiftUI.Font.TextStyle, design: SwiftUI.Font.Design): SwiftUI.Font;
    /**
     * Adds italics to the font.
     */
    italic(): SwiftUI.Font;
    /**
     * Adjusts the font to enable all small capitals.
     */
    smallCaps(): SwiftUI.Font;
    /**
     * Adjusts the font to enable lowercase small capitals.
     */
    lowercaseSmallCaps(): SwiftUI.Font;
    /**
     * Adjusts the font to enable uppercase small capitals.
     */
    uppercaseSmallCaps(): SwiftUI.Font;
    /**
     * Returns a modified font that uses fixed-width digits, while leaving
 
other characters proportionally spaced.
     */
    monospacedDigit(): SwiftUI.Font;
    /**
     * Sets the weight of the font.
     * @paramLabel _
     */
    weight(param1: SwiftUI.Font.Weight): SwiftUI.Font;
    /**
     * @paramLabel _
     */
    width(param1: SwiftUI.Font.Width): SwiftUI.Font;
    /**
     * Adds bold styling to the font.
     */
    bold(): SwiftUI.Font;
    /**
     * Returns a fixed-width font from the same family as the base font.
     */
    monospaced(): SwiftUI.Font;
    /**
     * Adjusts the line spacing of a font.
     * @paramLabel _
     */
    leading(param1: SwiftUI.Font.Leading): SwiftUI.Font;
    /**
     * Specifies a system font to use, along with the style, weight, and any
 
design parameters you want applied to the text.
     * @paramLabel size
     * @paramLabel weight
     * @paramLabel design
     */
    static system(size: CoreGraphics.CGFloat, weight: SwiftUI.Font.Weight, design: SwiftUI.Font.Design): SwiftUI.Font;
    /**
     * Specifies a system font to use, along with the style, weight, and any
 
design parameters you want applied to the text.
     * @paramLabel size
     * @paramLabel weight
     * @paramLabel design
     */
    static system(size: CoreGraphics.CGFloat, weight: SwiftUI.Font.Weight, design: SwiftUI.Font.Design): SwiftUI.Font;
    /**
     * Create a custom font with the given 
 and 
 that scales with
 
the body text style.
     * @paramLabel _
     * @paramLabel size
     */
    static custom(param1: Swift.String, size: CoreGraphics.CGFloat): SwiftUI.Font;
    /**
     * Create a custom font with the given 
 and 
 that scales with
 
the body text style.
     * @paramLabel _
     * @paramLabel size
     * @paramLabel relativeTo
     */
    static custom(param1: Swift.String, size: CoreGraphics.CGFloat, relativeTo: SwiftUI.Font.TextStyle): SwiftUI.Font;
    /**
     * Create a custom font with the given 
 and 
 that scales with
 
the body text style.
     * @paramLabel _
     * @paramLabel fixedSize
     */
    static custom(param1: Swift.String, fixedSize: CoreGraphics.CGFloat): SwiftUI.Font;
    /**
     * Creates a custom font from a platform font instance.
     * @paramLabel _
     */
    constructor(param1: CoreText.CTFont);
}