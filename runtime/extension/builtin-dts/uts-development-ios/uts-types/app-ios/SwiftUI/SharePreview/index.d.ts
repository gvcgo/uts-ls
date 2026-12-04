import * as Swift from 'Swift';
import * as CoreTransferable from 'CoreTransferable';
import * as SwiftUI from 'SwiftUI';

/**
 * A representation of a type to display in a share preview.
 */
export class SharePreview<Image, Icon>{
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel image
     * @paramLabel icon
     */
    constructor<Image, Icon>(param1: SwiftUI.LocalizedStringKey, image: Image, icon: Icon);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel image
     * @paramLabel icon
     */
    constructor<Image, Icon, S>(param1: S, image: Image, icon: Icon);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel image
     * @paramLabel icon
     */
    constructor<Image, Icon>(param1: SwiftUI.Text, image: Image, icon: Icon);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel icon
     */
    constructor<Image = Swift.Never, Icon>(param1: SwiftUI.LocalizedStringKey, icon: Icon);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel icon
     */
    constructor<Image = Swift.Never, Icon, S>(param1: S, icon: Icon);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel icon
     */
    constructor<Image = Swift.Never, Icon>(param1: SwiftUI.Text, icon: Icon);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel image
     */
    constructor<Image, Icon = Swift.Never>(param1: SwiftUI.LocalizedStringKey, image: Image);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel image
     */
    constructor<Image, Icon = Swift.Never, S>(param1: S, image: Image);
    /**
     * Creates a preview representation.
     * @paramLabel _
     * @paramLabel image
     */
    constructor<Image, Icon = Swift.Never>(param1: SwiftUI.Text, image: Image);
    /**
     * Creates a preview representation.
     * @paramLabel _
     */
    constructor<Image = Swift.Never, Icon = Swift.Never>(param1: SwiftUI.LocalizedStringKey);
    /**
     * Creates a preview representation.
     * @paramLabel _
     */
    constructor<Image = Swift.Never, Icon = Swift.Never, S>(param1: S);
    /**
     * Creates a preview representation.
     * @paramLabel _
     */
    constructor<Image = Swift.Never, Icon = Swift.Never>(param1: SwiftUI.Text);
}