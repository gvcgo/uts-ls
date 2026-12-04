import * as UIKit from 'UIKit';
import * as SwiftUI from 'SwiftUI';

/**
 * The kind of autocapitalization behavior applied during text input.
 */
export class TextInputAutocapitalization{
    /**
     * Defines an autocapitalizing behavior that will not capitalize anything.
     */
    static never: SwiftUI.TextInputAutocapitalization
    /**
     * Defines an autocapitalizing behavior that will capitalize the first
 
letter of every word.
     */
    static words: SwiftUI.TextInputAutocapitalization
    /**
     * Defines an autocapitalizing behavior that will capitalize the first
 
letter in every sentence.
     */
    static sentences: SwiftUI.TextInputAutocapitalization
    /**
     * Defines an autocapitalizing behavior that will capitalize every letter.
     */
    static characters: SwiftUI.TextInputAutocapitalization
    /**
     * Creates a new 
 struct from a
 
 enum.
     * @paramLabel _
     */
    constructor(param1: UIKit.UITextAutocapitalizationType);
}