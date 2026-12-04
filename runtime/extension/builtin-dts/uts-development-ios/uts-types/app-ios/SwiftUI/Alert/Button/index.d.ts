import * as SwiftUI from 'SwiftUI';

export namespace Alert{
    /**
     * A button that represents an operation of an alert presentation.
     */
    export class Button{
        /**
         * @paramLabel _
         * @paramLabel action
         */
        static default(param1: SwiftUI.Text, action: (param0: void)=> void): SwiftUI.Alert.Button;
        /**
         * Creates an alert button that indicates cancellation, with a custom
 
label.
         * @paramLabel _
         * @paramLabel action
         */
        static cancel(param1: SwiftUI.Text, action: (param0: void)=> void): SwiftUI.Alert.Button;
        /**
         * Creates an alert button that indicates cancellation, with a custom
 
label.
         * @paramLabel _
         */
        static cancel(param1: (param0: void)=> void): SwiftUI.Alert.Button;
        /**
         * Creates an alert button with a style that indicates a destructive
 
action.
         * @paramLabel _
         * @paramLabel action
         */
        static destructive(param1: SwiftUI.Text, action: (param0: void)=> void): SwiftUI.Alert.Button;
    }
}