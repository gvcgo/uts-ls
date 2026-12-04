import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface ControlGroupStyle<Self.Body>{
    /**
     * @paramLabel configuration
     */
    makeBody<ControlGroupStyle>(configuration: SwiftUI.ControlGroupStyleConfiguration): Self.Body;
}

export namespace ControlGroupStyle{
    export var navigation: SwiftUI.NavigationControlGroupStyle
    export var automatic: SwiftUI.AutomaticControlGroupStyle
}