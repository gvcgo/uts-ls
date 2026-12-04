import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as FamilyControls from 'FamilyControls';

/**
 * A view in which users specify applications, web domains,
 
and categories without revealing their choices to the app.
 */
export class FamilyActivityPicker{
    /**
     * Creates a new activity picker with optional header and footer text.
     * @paramLabel selection
     */
    constructor(selection: SwiftUI.Binding<FamilyControls.FamilyActivitySelection>);
    /**
     * Creates a new activity picker with optional header and footer text.
     * @paramLabel headerText
     * @paramLabel footerText
     * @paramLabel selection
     */
    constructor(headerText: Swift.String, footerText: Swift.String, selection: SwiftUI.Binding<FamilyControls.FamilyActivitySelection>);
    /**
     * The content and behavior of the view.
     */
    body: some
}