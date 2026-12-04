import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A standard label for user interface items, consisting of an icon with a
 
title.
 */
export class Label<Title, Icon>{
    /**
     * Creates a label representing a family activity category.
     * @paramLabel title
     * @paramLabel icon
     */
    constructor<Title, Icon>(title: (param0: void)=> Title, icon: (param0: void)=> Icon);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a label representing a family activity category.
     * @paramLabel _
     * @paramLabel image
     */
    constructor<Title = SwiftUI.Text, Icon = SwiftUI.Image>(param1: SwiftUI.LocalizedStringKey, image: Swift.String);
    /**
     * Creates a label representing a family activity category.
     * @paramLabel _
     * @paramLabel systemImage
     */
    constructor<Title = SwiftUI.Text, Icon = SwiftUI.Image>(param1: SwiftUI.LocalizedStringKey, systemImage: Swift.String);
    /**
     * Creates a label representing a family activity category.
     * @paramLabel _
     * @paramLabel image
     */
    constructor<Title = SwiftUI.Text, Icon = SwiftUI.Image, S>(param1: S, image: Swift.String);
    /**
     * Creates a label representing a family activity category.
     * @paramLabel _
     * @paramLabel systemImage
     */
    constructor<Title = SwiftUI.Text, Icon = SwiftUI.Image, S>(param1: S, systemImage: Swift.String);
    /**
     * Creates a label representing a family activity category.
     * @paramLabel _
     */
    constructor<Title = SwiftUI.LabelStyleConfiguration.Title, Icon = SwiftUI.LabelStyleConfiguration.Icon>(param1: SwiftUI.LabelStyleConfiguration);
}