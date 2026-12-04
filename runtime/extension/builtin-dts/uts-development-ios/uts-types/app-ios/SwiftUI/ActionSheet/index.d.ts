import * as SwiftUI from 'SwiftUI';

/**
 * A representation of an action sheet presentation.
 */
export class ActionSheet{
    /**
     * Creates an action sheet with the provided buttons.
     * @paramLabel title
     * @paramLabel message
     * @paramLabel buttons
     */
    constructor(title: SwiftUI.Text, message: SwiftUI.Text, buttons: SwiftUI.Alert.Button[]);
}