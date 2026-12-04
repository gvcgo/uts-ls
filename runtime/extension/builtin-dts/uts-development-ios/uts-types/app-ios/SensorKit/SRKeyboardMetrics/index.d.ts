export * from "./SentimentCategory"
export * from "./ProbabilityMetric"

import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The configuration of a device’s keyboard and its usage patterns.
 */
export class SRKeyboardMetrics extends ObjectiveC.NSObject{
    /**
     * The duration that the report spans.
     */
    duration: Swift.Double
    /**
     * The identifier of the keyboard in the keyboard list.
     */
    keyboardIdentifier: Swift.String
    /**
     * The version of keyboard metrics.
     */
    version: Swift.String
    /**
     * The width, in millimeters, of the keyboard in the report.
     */
    width: Foundation.Measurement<Foundation.UnitLength>
    /**
     * The height, in millimeters, of the keyboard in the report.
     */
    height: Foundation.Measurement<Foundation.UnitLength>
    /**
     *  The active keyboard languages in the session.
     */
    inputModes: Swift.String[]
    constructor();
    /**
     * The total number of typed words for the keyboard.
     */
    totalWords: Swift.Int
    /**
     * The total number of altered words for the keyboard.
     */
    totalAlteredWords: Swift.Int
    /**
     * The total number of taps for the keyboard.
     */
    totalTaps: Swift.Int
    /**
     * The total number of drags for the keyboard.
     */
    totalDrags: Swift.Int
    /**
     * The total number of deletions for the keyboard.
     */
    totalDeletes: Swift.Int
    /**
     * The total number of emojis for the keyboard.
     */
    totalEmojis: Swift.Int
    /**
     * The total number of completed paths for the keyboard.
     */
    totalPaths: Swift.Int
    /**
     * The total time to complete paths for the keyboard.
     */
    totalPathTime: Swift.Double
    /**
     * The total length of completed paths for the keyboard.
     */
    totalPathLength: Foundation.Measurement<Foundation.UnitLength>
    /**
     * The total number of autocorrections for the keyboard.
     */
    totalAutoCorrections: Swift.Int
    /**
     * The total number of space corrections for the keyboard.
     */
    totalSpaceCorrections: Swift.Int
    /**
     * The total number of retro corrections for the keyboard.
     */
    totalRetroCorrections: Swift.Int
    /**
     * The total number of transposition corrections for the keyboard.
     */
    totalTranspositionCorrections: Swift.Int
    /**
     * The total number of Insert key corrections for the keyboard.
     */
    totalInsertKeyCorrections: Swift.Int
    /**
     * The total number of skip touch corrections for the keyboard.
     */
    totalSkipTouchCorrections: Swift.Int
    /**
     * The total number of near key corrections for the keyboard.
     */
    totalNearKeyCorrections: Swift.Int
    /**
     * The total number of substitution corrections for the keyboard.
     */
    totalSubstitutionCorrections: Swift.Int
    /**
     * The total number of hit test corrections for the keyboard.
     */
    totalHitTestCorrections: Swift.Int
    /**
     * The total amount of typing time for the keyboard.
     */
    totalTypingDuration: Swift.Double
    /**
     * The distance from the touch up to the center of any key.
     */
    upErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The distance from the touch down to the center of any key.
     */
    downErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The distance from the touch up to the right centroid of the Space bar.
     */
    spaceUpErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The distance from the touch down to the right centroid of the Space bar.
     */
    spaceDownErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The distance from the touch up to the center of the Delete key.
     */
    deleteUpErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The distance from the touch down to the center of the Delete key.
     */
    deleteDownErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The distance from the touch up to the center of the intended key of a character in a short word.
     */
    shortWordCharKeyUpErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The distance from the touch down to the center of the intended key of a character in a short word.
     */
    shortWordCharKeyDownErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>
    /**
     * The duration between touch down to touch up for any key.
     */
    touchDownUp: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch down and touch up of all Space bar events for the keyboard.
     */
    spaceTouchDownUp: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch down and touch up of all Delete key events for the keyboard.
     */
    deleteTouchDownUp: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch down and touch up of all character keys in short words for the keyboard. 
     */
    shortWordCharKeyTouchDownUp: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch down to touch down for any key.
     */
    touchDownDown: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up on a character key and touch down on a word in the prediction bar.
     */
    charKeyToPrediction: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up on a character key and touch down on any sequential character key in a short word.
     */
    shortWordCharKeyToCharKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up on a character key and touch down on the next sequential key.
     */
    charKeyToAnyTapKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of any key and touch down on a sequential character key.
     */
    anyTapToCharKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Space bar and touch down of a sequential character key.
     */
    spaceToCharKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of a character key and touch down of a sequential Space bar.
     */
    charKeyToSpaceKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Space bar and touch down of a sequential Delete key.
     */
    spaceToDeleteKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Delete key and touch down of a sequential Space bar.
     */
    deleteToSpaceKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Space bar and touch down of a sequential Space bar.
     */
    spaceToSpaceKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Space bar and touch down of a sequential Shift key.
     */
    spaceToShiftKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Space bar and touch down of a sequential plane change key.
     */
    spaceToPlaneChangeKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Space bar and touch down of a sequential selection from the prediction bar.
     */
    spaceToPredictionKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Delete key and touch down of a sequential character key.
     */
    deleteToCharKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of a character key and touch down of a sequential Delete key.
     */
    charKeyToDelete: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Delete key and touch down of a sequential Delete key.
     */
    deleteToDelete: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Delete key and touch down of a sequential Shift key.
     */
    deleteToShiftKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Delete key and touch down of a sequential plane change key.
     */
    deleteToPlaneChangeKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of any key and touch down on a plane change key.
     */
    anyTapToPlaneChangeKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up on a plane change key and touch down on the next sequential key.
     */
    planeChangeToAnyTap: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of a character key and touch down of a sequential plane change key.
     */
    charKeyToPlaneChangeKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of a plane change key and touch down of any key.
     */
    planeChangeKeyToCharKey: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * Sample values of the ratio of error distance between the intended and actual path.
     */
    pathErrorDistanceRatio: Foundation.NSNumber[]
    /**
     * The duration between touch up of the Delete key and touch down of a sequential path.
     */
    deleteToPath: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Delete key and touch down of a continuous path.
     */
    pathToDelete: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of the Space bar and touch down to begin a sequential path.
     */
    spaceToPath: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of a path and touch down of a sequential Space bar.
     */
    pathToSpace: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The duration between touch up of a path and touch down of a sequential path.
     */
    pathToPath: SensorKit.ProbabilityMetric<Foundation.UnitDuration>
    /**
     * The distance from the touch up to the center of the intended key of the characters of a long word.
     */
    longWordUpErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>[]
    /**
     * The distance from the touch down to the center of the intended key of the characters of a long word.
     */
    longWordDownErrorDistance: SensorKit.ProbabilityMetric<Foundation.UnitLength>[]
    /**
     * The duration between touch down and touch up of the character keys of all the long words for the keyboard.
     */
    longWordTouchDownUp: SensorKit.ProbabilityMetric<Foundation.UnitDuration>[]
    /**
     * The duration between touch down and touch down of the character keys of all the long words for the keyboard.
     */
    longWordTouchDownDown: SensorKit.ProbabilityMetric<Foundation.UnitDuration>[]
    /**
     * The duration between touch up of the Delete key and touch down of a sequential Delete key for an entire word.
     */
    deleteToDeletes: SensorKit.ProbabilityMetric<Foundation.UnitDuration>[]
    /**
     * The total number of pauses during the session.
     */
    totalPauses: Swift.Int
    /**
     * The total number of pauses while drawing a path for a word.
     */
    totalPathPauses: Swift.Int
    /**
     * The user's typing rate in characters per second.
     */
    typingSpeed: Swift.Double
    /**
     * The QuickType words per minute in the session.
     */
    pathTypingSpeed: Swift.Double
    /**
     * The total number of continuous typing episodes during the session.
     */
    totalTypingEpisodes: Swift.Int
    /**
     * Provides the number of typed words for the specified sentiment in the report. 
     * @paramLabel for
     */
    wordCount(_for: SensorKit.SRKeyboardMetrics.SentimentCategory): Swift.Int;
    /**
     * Provides the number of typed emojis for the specified sentiment in the report.
     * @paramLabel for
     */
    emojiCount(_for: SensorKit.SRKeyboardMetrics.SentimentCategory): Swift.Int;
}