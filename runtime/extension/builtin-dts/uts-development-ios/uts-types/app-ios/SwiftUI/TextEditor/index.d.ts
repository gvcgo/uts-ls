import * as SwiftUI from 'SwiftUI';

/**
 * A view that can display and edit long-form text.
 */
export class TextEditor{
    /**
     * Creates a plain text editor.
     * @paramLabel text
     */
    constructor(text: SwiftUI.Binding<Swift.String>);
    /**
     * The content and behavior of the view.
     */
    body: some
}