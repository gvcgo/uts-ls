import * as Foundation from 'Foundation';
import * as CoreTransferable from 'CoreTransferable';
import * as Swift from 'Swift';
import * as Data from 'Data';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that controls a sharing presentation.
 */
export class ShareLink<Data, PreviewImage, PreviewIcon, Label, Data.Element>{
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     * @paramLabel label
     */
    constructor<Data, PreviewImage, PreviewIcon, Label, Data.Element>(items: Data, subject: SwiftUI.Text, message: SwiftUI.Text, preview: (param0: (Data.Element))=> SwiftUI.SharePreview<PreviewImage, PreviewIcon>, label: (param0: void)=> Label);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     * @paramLabel label
     */
    constructor<Data = Swift.CollectionOfOne<I>, PreviewImage, PreviewIcon, Label, I>(item: I, subject: SwiftUI.Text, message: SwiftUI.Text, preview: SwiftUI.SharePreview<PreviewImage, PreviewIcon>, label: (param0: void)=> Label);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel label
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label>(items: Data, subject: SwiftUI.Text, message: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel label
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label>(items: Data, subject: SwiftUI.Text, message: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel label
     */
    constructor<Data = Swift.CollectionOfOne<Foundation.URL>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label>(item: Foundation.URL, subject: SwiftUI.Text, message: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel label
     */
    constructor<Data = Swift.CollectionOfOne<Swift.String>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label>(item: Swift.String, subject: SwiftUI.Text, message: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, Data.Element>(items: Data, subject: SwiftUI.Text, message: SwiftUI.Text, preview: (param0: (Data.Element))=> SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, Data.Element>(param1: SwiftUI.LocalizedStringKey, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text, preview: (param0: (Data.Element))=> SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, S, Data.Element>(param1: S, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text, preview: (param0: (Data.Element))=> SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, Data.Element>(param1: SwiftUI.Text, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text, preview: (param0: (Data.Element))=> SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data = Swift.CollectionOfOne<I>, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, I>(item: I, subject: SwiftUI.Text, message: SwiftUI.Text, preview: SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data = Swift.CollectionOfOne<I>, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, I>(param1: SwiftUI.LocalizedStringKey, item: I, subject: SwiftUI.Text, message: SwiftUI.Text, preview: SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data = Swift.CollectionOfOne<I>, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, S, I>(param1: S, item: I, subject: SwiftUI.Text, message: SwiftUI.Text, preview: SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     * @paramLabel preview
     */
    constructor<Data = Swift.CollectionOfOne<I>, PreviewImage, PreviewIcon, Label = SwiftUI.DefaultShareLinkLabel, I>(param1: SwiftUI.Text, item: I, subject: SwiftUI.Text, message: SwiftUI.Text, preview: SwiftUI.SharePreview<PreviewImage, PreviewIcon>);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.LocalizedStringKey, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel, S>(param1: S, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.Text, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.LocalizedStringKey, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel, S>(param1: S, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel items
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.Text, items: Data, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Foundation.URL>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(item: Foundation.URL, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Swift.String>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(item: Swift.String, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Foundation.URL>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.LocalizedStringKey, item: Foundation.URL, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Swift.String>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.LocalizedStringKey, item: Swift.String, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Foundation.URL>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel, S>(param1: S, item: Foundation.URL, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Swift.String>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel, S>(param1: S, item: Swift.String, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Foundation.URL>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.Text, item: Foundation.URL, subject: SwiftUI.Text, message: SwiftUI.Text);
    /**
     * Creates an instance, with a custom label, that presents the share
 
interface.
     * @paramLabel _
     * @paramLabel item
     * @paramLabel subject
     * @paramLabel message
     */
    constructor<Data = Swift.CollectionOfOne<Swift.String>, PreviewImage = Swift.Never, PreviewIcon = Swift.Never, Label = SwiftUI.DefaultShareLinkLabel>(param1: SwiftUI.Text, item: Swift.String, subject: SwiftUI.Text, message: SwiftUI.Text);
}