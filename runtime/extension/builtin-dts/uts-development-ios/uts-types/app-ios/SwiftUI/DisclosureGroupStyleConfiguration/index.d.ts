export * from "./Content"
export * from "./Label"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class DisclosureGroupStyleConfiguration{
    label: SwiftUI.DisclosureGroupStyleConfiguration.Label
    content: SwiftUI.DisclosureGroupStyleConfiguration.Content
    isExpanded: Swift.Bool
    $isExpanded: SwiftUI.Binding<Swift.Bool>
}