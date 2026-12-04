import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A scene that presents a group of identically structured windows.
 */
export class WindowGroup<Content>{
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Content>(id: Swift.String, content: (param0: void)=> Content);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Content>(param1: SwiftUI.Text, id: Swift.String, content: (param0: void)=> Content);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Content>(param1: SwiftUI.LocalizedStringKey, id: Swift.String, content: (param0: void)=> Content);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Content, S>(param1: S, id: Swift.String, content: (param0: void)=> Content);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Content>(param1: SwiftUI.Text, content: (param0: void)=> Content);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Content>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Content, S>(param1: S, content: (param0: void)=> Content);
    /**
     * The content and behavior of the scene.
     */
    body: some
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.Text, id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.LocalizedStringKey, id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, S, D, C>(param1: S, id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(_for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.Text, _for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.LocalizedStringKey, _for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel content
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, S, D, C>(param1: S, _for: D, content: (param0: (SwiftUI.Binding))=> C);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.Text, id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.LocalizedStringKey, id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, S, D, C>(param1: S, id: Swift.String, _for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(_for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.Text, _for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, D, C>(param1: SwiftUI.LocalizedStringKey, _for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
    /**
     * Creates a window group with a localized title and an identifier.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel content
     * @paramLabel defaultValue
     */
    constructor<Content = SwiftUI.PresentedWindowContent<D, S, D, C>(param1: S, _for: D, content: (param0: (SwiftUI.Binding<D>))=> C, defaultValue: (param0: void)=> D);
}