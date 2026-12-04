import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface DisclosureGroupStyle<Self.Body>{
    /**
     * @paramLabel configuration
     */
    makeBody<DisclosureGroupStyle>(configuration: SwiftUI.DisclosureGroupStyleConfiguration): Self.Body;
}

export namespace DisclosureGroupStyle{
    export var automatic: SwiftUI.AutomaticDisclosureGroupStyle
}