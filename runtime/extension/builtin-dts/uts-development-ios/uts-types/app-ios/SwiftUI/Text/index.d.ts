export * from "./LineStyle"
export * from "./Case"
export * from "./TruncationMode"
export * from "./DateStyle"

import * as CoreGraphics from 'CoreGraphics';
import * as F from 'F';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that displays one or more lines of read-only text.
 */
export class Text{
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel verbatim
     */
    constructor(verbatim: Swift.String);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     */
    constructor(param1: SwiftUI.Image);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     * @paramLabel formatter
     */
    constructor<Subject>(param1: Subject, formatter: Foundation.Formatter);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     * @paramLabel formatter
     */
    constructor<Subject>(param1: Subject, formatter: Foundation.Formatter);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     * @paramLabel format
     */
    constructor<F, F.FormatInput>(param1: F.FormatInput, format: F);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     * @paramLabel style
     */
    constructor(param1: Foundation.Date, style: SwiftUI.Text.DateStyle);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     */
    constructor(param1: Swift.ClosedRange<Foundation.Date>);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     */
    constructor(param1: Foundation.DateInterval);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel timerInterval
     * @paramLabel pauseTime
     * @paramLabel countsDown
     * @paramLabel showsHours
     */
    constructor(timerInterval: Swift.ClosedRange<Foundation.Date>, pauseTime: Foundation.Date, countsDown: Swift.Bool, showsHours: Swift.Bool);
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     * @paramLabel tableName
     * @paramLabel bundle
     * @paramLabel comment
     */
    constructor(param1: SwiftUI.LocalizedStringKey, tableName: Swift.String, bundle: Foundation.Bundle, comment: Swift.StaticString);
    /**
     * Sets whether VoiceOver should always speak all punctuation in the text view.
     * @paramLabel _
     */
    speechAlwaysIncludesPunctuation(param1: Swift.Bool): SwiftUI.Text;
    /**
     * Sets whether VoiceOver should speak the contents of the text view character by character.
     * @paramLabel _
     */
    speechSpellsOutCharacters(param1: Swift.Bool): SwiftUI.Text;
    /**
     * Raises or lowers the pitch of spoken text.
     * @paramLabel _
     */
    speechAdjustedPitch(param1: Swift.Double): SwiftUI.Text;
    /**
     * Controls whether to queue pending announcements behind existing speech rather than
 
interrupting speech in progress.
     * @paramLabel _
     */
    speechAnnouncementsQueued(param1: Swift.Bool): SwiftUI.Text;
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     */
    constructor(param1: Foundation.LocalizedStringResource);
    /**
     * Sets the color of the text displayed by this view.
     * @paramLabel _
     */
    foregroundColor(param1: SwiftUI.Color): SwiftUI.Text;
    /**
     * Sets the default font for text in the view.
     * @paramLabel _
     */
    font(param1: SwiftUI.Font): SwiftUI.Text;
    /**
     * Sets the font weight of the text.
     * @paramLabel _
     */
    fontWeight(param1: SwiftUI.Font.Weight): SwiftUI.Text;
    /**
     * @paramLabel _
     */
    fontWidth(param1: SwiftUI.Font.Width): SwiftUI.Text;
    /**
     * Applies a bold font weight to the text.
     */
    bold(): SwiftUI.Text;
    /**
     * Applies a bold font weight to the text.
     * @paramLabel _
     */
    bold(param1: Swift.Bool): SwiftUI.Text;
    /**
     * Applies italics to the text.
     */
    italic(): SwiftUI.Text;
    /**
     * Applies italics to the text.
     * @paramLabel _
     */
    italic(param1: Swift.Bool): SwiftUI.Text;
    /**
     * Sets the font design of the text.
     * @paramLabel _
     */
    fontDesign(param1: SwiftUI.Font.Design): SwiftUI.Text;
    /**
     * Modifies the text view’s font to use fixed-width digits, while leaving
 
other characters proportionally spaced.
     */
    monospacedDigit(): SwiftUI.Text;
    /**
     * Applies a strikethrough to the text.
     * @paramLabel _
     * @paramLabel color
     */
    strikethrough(param1: Swift.Bool, color: SwiftUI.Color): SwiftUI.Text;
    /**
     * Applies a strikethrough to the text.
     * @paramLabel _
     * @paramLabel pattern
     * @paramLabel color
     */
    strikethrough(param1: Swift.Bool, pattern: SwiftUI.Text.LineStyle.Pattern, color: SwiftUI.Color): SwiftUI.Text;
    /**
     * Applies an underline to the text.
     * @paramLabel _
     * @paramLabel color
     */
    underline(param1: Swift.Bool, color: SwiftUI.Color): SwiftUI.Text;
    /**
     * Applies an underline to the text.
     * @paramLabel _
     * @paramLabel pattern
     * @paramLabel color
     */
    underline(param1: Swift.Bool, pattern: SwiftUI.Text.LineStyle.Pattern, color: SwiftUI.Color): SwiftUI.Text;
    /**
     * Sets the spacing, or kerning, between characters.
     * @paramLabel _
     */
    kerning(param1: CoreGraphics.CGFloat): SwiftUI.Text;
    /**
     * Sets the tracking for the text.
     * @paramLabel _
     */
    tracking(param1: CoreGraphics.CGFloat): SwiftUI.Text;
    /**
     * Sets the vertical offset for the text relative to its baseline.
     * @paramLabel _
     */
    baselineOffset(param1: CoreGraphics.CGFloat): SwiftUI.Text;
    /**
     * Sets an accessibility text content type.
     * @paramLabel _
     */
    accessibilityTextContentType(param1: SwiftUI.AccessibilityTextContentType): SwiftUI.Text;
    /**
     * Sets the accessibility level of this heading.
     * @paramLabel _
     */
    accessibilityHeading(param1: SwiftUI.AccessibilityHeadingLevel): SwiftUI.Text;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel(param1: SwiftUI.Text): SwiftUI.Text;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel(param1: SwiftUI.LocalizedStringKey): SwiftUI.Text;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel<S>(param1: S): SwiftUI.Text;
    /**
     * Creates an instance that displays a timer counting within the provided
 
interval.
     * @paramLabel _
     */
    constructor(param1: Foundation.AttributedString);
}