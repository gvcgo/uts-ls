import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * Designates a Rotor that replaces one of the automatic, system-provided
 
Rotors with a developer-provided Rotor.
 */
export class AccessibilitySystemRotor{
    /**
     * System Rotors allowing users to iterate through links or visited links.
     * @paramLabel visited
     */
    static links(visited: Swift.Bool): SwiftUI.AccessibilitySystemRotor;
    /**
     * System Rotor allowing users to iterate through all links.
     */
    static links: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotors allowing users to iterate through all headings, of various
 
heading levels.
     * @paramLabel level
     */
    static headings(level: SwiftUI.AccessibilityHeadingLevel): SwiftUI.AccessibilitySystemRotor;
    /**
     * System Rotor allowing users to iterate through all headings.
     */
    static headings: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all the ranges of
 
bolded text.
     */
    static boldText: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all the ranges of
 
italicized text.
     */
    static italicText: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all the ranges of
 
underlined text.
     */
    static underlineText: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all the ranges of
 
mis-spelled words.
     */
    static misspelledWords: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all images.
     */
    static images: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all text fields.
     */
    static textFields: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all tables.
     */
    static tables: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all lists.
     */
    static lists: SwiftUI.AccessibilitySystemRotor
    /**
     * System Rotor allowing users to iterate through all landmarks.
     */
    static landmarks: SwiftUI.AccessibilitySystemRotor
}