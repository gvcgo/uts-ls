export * from "./Content"
export * from "./Label"

import * as SwiftUI from 'SwiftUI';

/**
 * The properties of a group box instance.
 */
export class GroupBoxStyleConfiguration{
    /**
     * A view that provides the title of the group box.
     */
    label: SwiftUI.GroupBoxStyleConfiguration.Label
    /**
     * A view that represents the content of the group box.
     */
    content: SwiftUI.GroupBoxStyleConfiguration.Content
}