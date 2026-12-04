import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface ButtonStyle<Self.Body>{
    /**
     * Creates a view that represents the body of a button.
     * @paramLabel configuration
     */
    makeBody<ButtonStyle>(configuration: SwiftUI.ButtonStyleConfiguration): Self.Body;
}