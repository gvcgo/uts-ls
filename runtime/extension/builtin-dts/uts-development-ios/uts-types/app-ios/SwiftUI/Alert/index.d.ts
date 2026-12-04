export * from "./Button"

import * as SwiftUI from 'SwiftUI';

/**
 * A representation of an alert presentation.
 */
export class Alert{
    /**
     * Creates an alert with two buttons.
     * @paramLabel title
     * @paramLabel message
     * @paramLabel dismissButton
     */
    constructor(title: SwiftUI.Text, message: SwiftUI.Text, dismissButton: SwiftUI.Alert.Button);
    /**
     * Creates an alert with two buttons.
     * @paramLabel title
     * @paramLabel message
     * @paramLabel primaryButton
     * @paramLabel secondaryButton
     */
    constructor(title: SwiftUI.Text, message: SwiftUI.Text, primaryButton: SwiftUI.Alert.Button, secondaryButton: SwiftUI.Alert.Button);
}