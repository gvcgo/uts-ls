import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A collection of environment values propagated through a view hierarchy.
 */
export class EnvironmentValues{
    /**
     * Creates an environment values instance.
     */
    constructor();
    /**
     * A string that represents the contents of the environment values
 
instance.
     */
    description: Swift.String
    /**
     * A Boolean value that determines whether the view hierarchy has
 
auto-correction enabled.
     */
    autocorrectionDisabled: Swift.Bool
    /**
     * A Boolean value that determines whether the view hierarchy has
 
auto-correction enabled.
     */
    disableAutocorrection: Swift.Bool
    /**
     * The symbol variant to use in this environment.
     */
    symbolVariants: SwiftUI.SymbolVariants
    /**
     * The size of content.
     */
    sizeCategory: SwiftUI.ContentSizeCategory
    managedObjectContext: CoreData.NSManagedObjectContext
    /**
     * The undo manager used to register a view’s undo operations.
     */
    undoManager: Foundation.UndoManager
    /**
     * The layout direction associated with the current environment.
     */
    layoutDirection: SwiftUI.LayoutDirection
    /**
     * The current redaction reasons applied to the view hierarchy.
     */
    redactionReasons: SwiftUI.RedactionReasons
    /**
     * The current phase of the scene.
     */
    scenePhase: SwiftUI.ScenePhase
    /**
     * The default minimum height of a row in a list.
     */
    defaultMinListRowHeight: CoreGraphics.CGFloat
    /**
     * The default minimum height of a header in a list.
     */
    defaultMinListHeaderHeight: CoreGraphics.CGFloat
    /**
     * The maximum number of lines that text can occupy in a view.
     */
    lineLimit: Swift.Int
    /**
     * The prominence to apply to section headers within a view.
     */
    headerProminence: SwiftUI.Prominence
    /**
     * The menu indicator visibility to apply to controls within a view.
     */
    menuIndicatorVisibility: SwiftUI.Visibility
    /**
     * A Boolean that indicates whether the quick actions feature is enabled.
     */
    accessibilityQuickActionsEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the view associated with this
 
environment allows user interaction.
     */
    isEnabled: Swift.Bool
    /**
     * Returns whether the nearest focusable ancestor has focus.
     */
    isFocused: Swift.Bool
    /**
     * A Boolean value that indicates whether the display or environment currently requires
 
reduced luminance.
     */
    isLuminanceReduced: Swift.Bool
    /**
     * An action that presents a window.
     */
    openWindow: SwiftUI.OpenWindowAction
    /**
     * An action that activates the standard rename interaction.
     */
    rename: SwiftUI.RenameAction
    /**
     * A Boolean that indicates whether the current platform supports opening
 
multiple windows.
     */
    supportsMultipleWindows: Swift.Bool
    /**
     * The default font of this environment.
     */
    font: SwiftUI.Font
    /**
     * The display scale of this environment.
     */
    displayScale: CoreGraphics.CGFloat
    /**
     * The image scale for this environment.
     */
    imageScale: SwiftUI.Image.Scale
    /**
     * The size of a pixel on the screen.
     */
    pixelLength: CoreGraphics.CGFloat
    /**
     * The font weight to apply to text.
     */
    legibilityWeight: SwiftUI.LegibilityWeight
    /**
     * The current locale that views should use.
     */
    locale: Foundation.Locale
    /**
     * The current calendar that views should use when handling dates.
     */
    calendar: Foundation.Calendar
    /**
     * The current time zone that views should use when handling dates.
     */
    timeZone: Foundation.TimeZone
    /**
     * The horizontal size class of this environment.
     */
    horizontalSizeClass: SwiftUI.UserInterfaceSizeClass
    /**
     * The vertical size class of this environment.
     */
    verticalSizeClass: SwiftUI.UserInterfaceSizeClass
    /**
     * The visiblity to apply to scroll indicators of any
 
vertically scrollable content.
     */
    verticalScrollIndicatorVisibility: SwiftUI.ScrollIndicatorVisibility
    /**
     * The visibility to apply to scroll indicators of any
 
horizontally scrollable content.
     */
    horizontalScrollIndicatorVisibility: SwiftUI.ScrollIndicatorVisibility
    /**
     * A Boolean value that indicates whether any scroll views associated
 
with this environment allow scrolling to occur.
     */
    isScrollEnabled: Swift.Bool
    /**
     * The way that scrollable content interacts with the software keyboard.
     */
    scrollDismissesKeyboardMode: SwiftUI.ScrollDismissesKeyboardMode
    /**
     * A Boolean value that indicates whether the user has enabled an assistive
 
technology.
     */
    accessibilityEnabled: Swift.Bool
    /**
     * Whether the system preference for Differentiate without Color is enabled.
     */
    accessibilityDifferentiateWithoutColor: Swift.Bool
    /**
     * Whether the system preference for Reduce Transparency is enabled.
     */
    accessibilityReduceTransparency: Swift.Bool
    /**
     * Whether the system preference for Reduce Motion is enabled.
     */
    accessibilityReduceMotion: Swift.Bool
    /**
     * Whether the system preference for Invert Colors is enabled.
     */
    accessibilityInvertColors: Swift.Bool
    /**
     * Whether the system preference for Show Button Shapes is enabled.
     */
    accessibilityShowButtonShapes: Swift.Bool
    /**
     * A Boolean value that indicates whether the VoiceOver screen reader is in use.
     */
    accessibilityVoiceOverEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the Switch Control motor accessibility feature is in use.
     */
    accessibilitySwitchControlEnabled: Swift.Bool
    /**
     * The current Dynamic Type size.
     */
    dynamicTypeSize: SwiftUI.DynamicTypeSize
    /**
     * The current symbol rendering mode, or 
 denoting that the
 
mode is picked automatically using the current image and
 
foreground style as parameters.
     */
    symbolRenderingMode: SwiftUI.SymbolRenderingMode
    /**
     * A Boolean value that indicates when the user is searching.
     */
    isSearching: Swift.Bool
    /**
     * An action that ends the current search interaction.
     */
    dismissSearch: SwiftUI.DismissSearchAction
    /**
     * The current placement of search suggestions.
     */
    searchSuggestionsPlacement: SwiftUI.SearchSuggestionsPlacement
    /**
     * A refresh action stored in a view’s environment.
     */
    refresh: SwiftUI.RefreshAction
    /**
     * An action that opens a URL.
     */
    openURL: SwiftUI.OpenURLAction
    /**
     * The keyboard shortcut that buttons in this environment will be triggered
 
with.
     */
    keyboardShortcut: SwiftUI.KeyboardShortcut
    /**
     * An action that dismisses the current presentation.
     */
    dismiss: SwiftUI.DismissAction
    /**
     * A Boolean value that indicates whether the view associated with this
 
environment is currently presented.
     */
    isPresented: Swift.Bool
    /**
     * A value that indicates how text instance aligns its lines when the
 
content wraps or contains newlines.
     */
    multilineTextAlignment: SwiftUI.TextAlignment
    /**
     * A value that indicates how the layout truncates the last line of text to
 
fit into the available space.
     */
    truncationMode: SwiftUI.Text.TruncationMode
    /**
     * The distance in points between the bottom of one line fragment and the
 
top of the next.
     */
    lineSpacing: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether inter-character spacing should
 
tighten to fit the text into the available space.
     */
    allowsTightening: Swift.Bool
    /**
     * The minimum permissible proportion to shrink the font size to fit
 
the text into the available space.
     */
    minimumScaleFactor: CoreGraphics.CGFloat
    /**
     * A stylistic override to transform the case of 
 when displayed,
 
using the environment’s locale.
     */
    textCase: SwiftUI.Text.Case
    /**
     * An indication of whether the user can edit the contents of a view
 
associated with this environment.
     */
    editMode: SwiftUI.Binding<SwiftUI.EditMode>
    /**
     * The size to apply to controls within a view.
     */
    controlSize: SwiftUI.ControlSize
    /**
     * The current method of animating the contents of views.
     */
    contentTransition: SwiftUI.ContentTransition
    /**
     * A Boolean value that controls whether views that render content
 
transitions use GPU-accelerated rendering.
     */
    contentTransitionAddsDrawingGroup: Swift.Bool
    /**
     * An optional style that overrides the default system background
 
style when set.
     */
    backgroundStyle: SwiftUI.AnyShapeStyle
    /**
     * Whether the Large Content Viewer is enabled.
     */
    accessibilityLargeContentViewerEnabled: Swift.Bool
    /**
     * A binding to the current presentation mode of the view associated with this
 
environment.
     */
    presentationMode: SwiftUI.Binding<SwiftUI.PresentationMode>
    /**
     * The color scheme of this environment.
     */
    colorScheme: SwiftUI.ColorScheme
    /**
     * The contrast associated with the color scheme of this environment.
     */
    colorSchemeContrast: SwiftUI.ColorSchemeContrast
    /**
     * The material underneath the current view.
     */
    backgroundMaterial: SwiftUI.Material
    /**
     * The preferred order of items for menus presented from this view.
     */
    menuOrder: SwiftUI.MenuOrder
}