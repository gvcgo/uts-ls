import * as SwiftUI from 'SwiftUI';

/**
 * Textual context that assistive technologies can use to improve the
 
presentation of spoken text.
 */
export class AccessibilityTextContentType{
    /**
     * A type that represents generic text that has no specific type.
     */
    static plain: SwiftUI.AccessibilityTextContentType
    /**
     * A type that represents text used for input, like in the Terminal app.
     */
    static console: SwiftUI.AccessibilityTextContentType
    /**
     * A type that represents text used by a file browser, like in the Finder app in macOS.
     */
    static fileSystem: SwiftUI.AccessibilityTextContentType
    /**
     * A type that represents text used in a message, like in the Messages app.
     */
    static messaging: SwiftUI.AccessibilityTextContentType
    /**
     * A type that represents text used in a story or poem, like in the Books app.
     */
    static narrative: SwiftUI.AccessibilityTextContentType
    /**
     * A type that represents text used in source code, like in Swift Playgrounds.
     */
    static sourceCode: SwiftUI.AccessibilityTextContentType
    /**
     * A type that represents text used in a grid of data, like in the Numbers app.
     */
    static spreadsheet: SwiftUI.AccessibilityTextContentType
    /**
     * A type that represents text used in a document, like in the Pages app.
     */
    static wordProcessing: SwiftUI.AccessibilityTextContentType
}