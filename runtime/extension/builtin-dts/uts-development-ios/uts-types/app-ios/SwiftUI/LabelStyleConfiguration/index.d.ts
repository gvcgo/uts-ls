export * from "./Icon"
export * from "./Title"

import * as SwiftUI from 'SwiftUI';

/**
 * The properties of a label.
 */
export class LabelStyleConfiguration{
    /**
     * A description of the labeled item.
     */
    title: SwiftUI.LabelStyleConfiguration.Title
    /**
     * A symbolic representation of the labeled item.
     */
    icon: SwiftUI.LabelStyleConfiguration.Icon
}