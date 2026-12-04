import * as _Concurrency from '_Concurrency';
import * as C from 'C';
import * as UIKit from 'UIKit';
import * as Accessibility from 'Accessibility';
import * as CoreFoundation from 'CoreFoundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as P from 'P';
import * as CoreTransferable from 'CoreTransferable';
import * as Combine from 'Combine';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Key from 'Key';
import * as K from 'K';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface View<Self.Body>{
    /**
     * The content and behavior of the view.
     */
    body: Self.Body
    /**
     * Sets the preferred visibility of the non-transient system views
 
overlaying the app.
     * @paramLabel _
     */
    persistentSystemOverlays<View>(param1: SwiftUI.Visibility): some;
    /**
     * @paramLabel leading
     * @paramLabel trailing
     */
    navigationBarItems<View, L, T>(leading: L, trailing: T): some;
    /**
     * @paramLabel leading
     */
    navigationBarItems<View, L>(leading: L): some;
    /**
     * @paramLabel trailing
     */
    navigationBarItems<View, T>(trailing: T): some;
    /**
     * @paramLabel _
     * @paramLabel alignment
     * @paramLabel _
     */
    overlayPreferenceValue<View, K, V>(param1: K, alignment: SwiftUI.Alignment, param3: (param0: (K.Value))=> V): some;
    /**
     * @paramLabel _
     * @paramLabel alignment
     * @paramLabel _
     */
    backgroundPreferenceValue<View, K, V>(param1: K, alignment: SwiftUI.Alignment, param3: (param0: (K.Value))=> V): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    overlayPreferenceValue<View, Key, T>(param1: Key, param2: (param0: (Key.Value))=> T): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    backgroundPreferenceValue<View, Key, T>(param1: Key, param2: (param0: (Key.Value))=> T): some;
    /**
     * @paramLabel _
     */
    datePickerStyle<View, S>(param1: S): some;
    /**
     * @paramLabel item
     * @paramLabel onDismiss
     * @paramLabel content
     */
    sheet<View, Item, Content>(item: SwiftUI.Binding, onDismiss: (param0: void)=> void, content: (param0: (Item))=> Content): some;
    /**
     * @paramLabel isPresented
     * @paramLabel onDismiss
     * @paramLabel content
     */
    sheet<View, Content>(isPresented: SwiftUI.Binding<Swift.Bool>, onDismiss: (param0: void)=> void, content: (param0: void)=> Content): some;
    /**
     * @paramLabel item
     * @paramLabel onDismiss
     * @paramLabel content
     */
    fullScreenCover<View, Item, Content>(item: SwiftUI.Binding, onDismiss: (param0: void)=> void, content: (param0: (Item))=> Content): some;
    /**
     * @paramLabel isPresented
     * @paramLabel onDismiss
     * @paramLabel content
     */
    fullScreenCover<View, Content>(isPresented: SwiftUI.Binding<Swift.Bool>, onDismiss: (param0: void)=> void, content: (param0: void)=> Content): some;
    /**
     * Adds an action to perform when this view recognizes a long press
 
gesture.
     * @paramLabel minimumDuration
     * @paramLabel maximumDistance
     * @paramLabel perform
     * @paramLabel onPressingChanged
     */
    onLongPressGesture<View>(minimumDuration: Swift.Double, maximumDistance: CoreGraphics.CGFloat, perform: (param0: void)=> void, onPressingChanged: (param0: (Swift.Bool))=> void): some;
    /**
     * Adds an action to perform when this view recognizes a long press
 
gesture.
     * @paramLabel minimumDuration
     * @paramLabel maximumDistance
     * @paramLabel pressing
     * @paramLabel perform
     */
    onLongPressGesture<View>(minimumDuration: Swift.Double, maximumDistance: CoreGraphics.CGFloat, pressing: (param0: (Swift.Bool))=> void, perform: (param0: void)=> void): some;
    /**
     * Sets whether to disable autocorrection for this view.
     * @paramLabel _
     */
    autocorrectionDisabled<View>(param1: Swift.Bool): some;
    /**
     * Sets whether to disable autocorrection for this view.
     * @paramLabel _
     */
    disableAutocorrection<View>(param1: Swift.Bool): some;
    /**
     * @paramLabel _
     */
    indexViewStyle<View, S>(param1: S): some;
    /**
     * Marks the view as containing sensitive, private user data.
     * @paramLabel _
     */
    privacySensitive<View>(param1: Swift.Bool): some;
    /**
     * Provides a closure that vends the drag representation to be used for a
 
particular data element.
     * @paramLabel _
     */
    itemProvider<View>(param1: (param0: void)=> Foundation.NSItemProvider): some;
    /**
     * Sets the available detents for the enclosing sheet, giving you
 
programmatic control of the currently selected detent.
     * @paramLabel _
     */
    presentationDetents<View>(param1: Swift.Set<SwiftUI.PresentationDetent>): some;
    /**
     * Sets the available detents for the enclosing sheet, giving you
 
programmatic control of the currently selected detent.
     * @paramLabel _
     * @paramLabel selection
     */
    presentationDetents<View>(param1: Swift.Set<SwiftUI.PresentationDetent>, selection: SwiftUI.Binding<SwiftUI.PresentationDetent>): some;
    /**
     * Sets the visibility of the drag indicator on top of a sheet.
     * @paramLabel _
     */
    presentationDragIndicator<View>(param1: SwiftUI.Visibility): some;
    /**
     * Adds a condition for whether the view’s view hierarchy is deletable.
     * @paramLabel _
     */
    deleteDisabled<View>(param1: Swift.Bool): some;
    /**
     * Makes symbols within the view show a particular variant.
     * @paramLabel _
     */
    symbolVariant<View>(param1: SwiftUI.SymbolVariants): some;
    /**
     * @paramLabel for
     * @paramLabel destination
     */
    navigationDestination<View, D, C>(_for: D, destination: (param0: (D))=> C): some;
    /**
     * @paramLabel isPresented
     * @paramLabel destination
     */
    navigationDestination<View, V>(isPresented: SwiftUI.Binding<Swift.Bool>, destination: (param0: void)=> V): some;
    /**
     * Adds a condition for whether the view’s view hierarchy is movable.
     * @paramLabel _
     */
    moveDisabled<View>(param1: Swift.Bool): some;
    /**
     * @paramLabel _
     */
    focusedObject<View, T>(param1: T): some;
    /**
     * @paramLabel _
     */
    focusedObject<View, T>(param1: T): some;
    /**
     * @paramLabel _
     */
    focusedSceneObject<View, T>(param1: T): some;
    /**
     * @paramLabel _
     */
    focusedSceneObject<View, T>(param1: T): some;
    /**
     * Tells a view that acts as a cell in a grid to span the specified
 
number of rows.
     * @paramLabel _
     */
    gridCellColumns<View>(param1: Swift.Int): some;
    /**
     * Specifies a custom alignment anchor for a view that acts as a grid cell.
     * @paramLabel _
     */
    gridCellAnchor<View>(param1: SwiftUI.UnitPoint): some;
    /**
     * Overrides the default horizontal alignment of the grid column that
 
the view appears in.
     * @paramLabel _
     */
    gridColumnAlignment<View>(param1: SwiftUI.HorizontalAlignment): some;
    /**
     * Asks grid layouts not to offer the view extra size in the specified
 
axes.
     * @paramLabel _
     */
    gridCellUnsizedAxes<View>(param1: SwiftUI.Axis.Set): some;
    /**
     * Activates this view as the source of a drag and drop operation.
     * @paramLabel _
     */
    onDrag<View>(param1: (param0: void)=> Foundation.NSItemProvider): some;
    /**
     * Activates this view as the source of a drag and drop operation.
     * @paramLabel _
     * @paramLabel preview
     */
    onDrag<View, V>(param1: (param0: void)=> Foundation.NSItemProvider, preview: (param0: void)=> V): some;
    /**
     * @paramLabel _
     */
    draggable<View, T>(param1: (param0: void)=> T): some;
    /**
     * @paramLabel _
     * @paramLabel preview
     */
    draggable<View, V, T>(param1: (param0: void)=> T, preview: (param0: void)=> V): some;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel _
     * @paramLabel _
     */
    accessibilityAction<View>(param1: SwiftUI.AccessibilityActionKind, param2: (param0: void)=> void): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel named
     * @paramLabel _
     */
    accessibilityAction<View>(named: SwiftUI.Text, param2: (param0: void)=> void): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel action
     * @paramLabel label
     */
    accessibilityAction<View, Label>(action: (param0: void)=> void, label: (param0: void)=> Label): some;
    /**
     * @paramLabel _
     */
    accessibilityActions<View, Content>(param1: (param0: void)=> Content): some;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel named
     * @paramLabel _
     */
    accessibilityAction<View>(named: SwiftUI.LocalizedStringKey, param2: (param0: void)=> void): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel named
     * @paramLabel _
     */
    accessibilityAction<View, S>(named: S, param2: (param0: void)=> void): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * @paramLabel _
     */
    tabViewStyle<View, S>(param1: S): some;
    /**
     * @paramLabel _
     */
    buttonStyle<View, S>(param1: S): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     */
    accessibilityRotor<View, Content>(param1: SwiftUI.Text, entries: (param0: void)=> Content): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     */
    accessibilityRotor<View, Content>(param1: SwiftUI.AccessibilitySystemRotor, entries: (param0: void)=> Content): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, EntryModel>(param1: SwiftUI.Text, entries: EntryModel[], entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryID
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, EntryModel, ID>(param1: SwiftUI.Text, entries: EntryModel[], entryID: Swift.KeyPath<EntryModel, ID>, entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, EntryModel>(param1: SwiftUI.AccessibilitySystemRotor, entries: EntryModel[], entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryID
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, EntryModel, ID>(param1: SwiftUI.AccessibilitySystemRotor, entries: EntryModel[], entryID: Swift.KeyPath<EntryModel, ID>, entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel textRanges
     */
    accessibilityRotor<View>(param1: SwiftUI.Text, textRanges: Swift.Range<Swift.String.Index>[]): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel textRanges
     */
    accessibilityRotor<View>(param1: SwiftUI.AccessibilitySystemRotor, textRanges: Swift.Range<Swift.String.Index>[]): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     */
    accessibilityRotor<View, Content>(param1: SwiftUI.LocalizedStringKey, entries: (param0: void)=> Content): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     */
    accessibilityRotor<View, L, Content>(param1: L, entries: (param0: void)=> Content): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, EntryModel>(param1: SwiftUI.LocalizedStringKey, entries: EntryModel[], entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, L, EntryModel>(param1: L, entries: EntryModel[], entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryID
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, EntryModel, ID>(param1: SwiftUI.LocalizedStringKey, entries: EntryModel[], entryID: Swift.KeyPath<EntryModel, ID>, entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel entries
     * @paramLabel entryID
     * @paramLabel entryLabel
     */
    accessibilityRotor<View, L, EntryModel, ID>(param1: L, entries: EntryModel[], entryID: Swift.KeyPath<EntryModel, ID>, entryLabel: Swift.KeyPath<EntryModel, Swift.String>): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel textRanges
     */
    accessibilityRotor<View>(param1: SwiftUI.LocalizedStringKey, textRanges: Swift.Range<Swift.String.Index>[]): some;
    /**
     * Create an Accessibility Rotor replacing the specified system-provided
 
Rotor. The Rotor will be attached to the current Accessibility element,
 
and each entry will go the specified range of that element.
     * @paramLabel _
     * @paramLabel textRanges
     */
    accessibilityRotor<View, L>(param1: L, textRanges: Swift.Range<Swift.String.Index>[]): some;
    /**
     * @paramLabel _
     * @paramLabel perform
     */
    onReceive<View, P>(param1: P, perform: (param0: (P.Output))=> void): some;
    /**
     * Modifies this view by binding its focus state to the given Boolean state
 
value.
     * @paramLabel _
     * @paramLabel equals
     */
    focused<View, Value>(param1: SwiftUI.FocusState, equals: Value): some;
    /**
     * Modifies this view by binding its focus state to the given Boolean state
 
value.
     * @paramLabel _
     */
    focused<View>(param1: SwiftUI.FocusState): some;
    /**
     * Hides the navigation bar for this view.
     * @paramLabel _
     */
    navigationBarHidden<View>(param1: Swift.Bool): some;
    /**
     * Sets the title and display mode in the navigation bar for this view.
     * @paramLabel _
     */
    navigationBarTitle<View>(param1: SwiftUI.Text): some;
    /**
     * Sets the title and display mode in the navigation bar for this view.
     * @paramLabel _
     */
    navigationBarTitle<View>(param1: SwiftUI.LocalizedStringKey): some;
    /**
     * Sets the title and display mode in the navigation bar for this view.
     * @paramLabel _
     */
    navigationBarTitle<View, S>(param1: S): some;
    /**
     * Sets the title and display mode in the navigation bar for this view.
     * @paramLabel _
     * @paramLabel displayMode
     */
    navigationBarTitle<View>(param1: SwiftUI.Text, displayMode: SwiftUI.NavigationBarItem.TitleDisplayMode): some;
    /**
     * Sets the title and display mode in the navigation bar for this view.
     * @paramLabel _
     * @paramLabel displayMode
     */
    navigationBarTitle<View>(param1: SwiftUI.LocalizedStringKey, displayMode: SwiftUI.NavigationBarItem.TitleDisplayMode): some;
    /**
     * Sets the title and display mode in the navigation bar for this view.
     * @paramLabel _
     * @paramLabel displayMode
     */
    navigationBarTitle<View, S>(param1: S, displayMode: SwiftUI.NavigationBarItem.TitleDisplayMode): some;
    /**
     * Hides the navigation bar back button for the view.
     * @paramLabel _
     */
    navigationBarBackButtonHidden<View>(param1: Swift.Bool): some;
    /**
     * @paramLabel _
     */
    modifier<View, T>(param1: T): SwiftUI.ModifiedContent<View, T>;
    /**
     * @paramLabel _
     */
    containerShape<View, T>(param1: T): some;
    /**
     * @paramLabel content
     */
    toolbarTitleMenu<View, C>(content: (param0: void)=> C): some;
    /**
     * Sets whether this view should ignore the system Smart Invert setting.
     * @paramLabel _
     */
    accessibilityIgnoresInvertColors<View>(param1: Swift.Bool): some;
    /**
     * Configures whether this view participates in hit test operations.
     * @paramLabel _
     */
    allowsHitTesting<View>(param1: Swift.Bool): some;
    /**
     * Adds an action to perform before this view appears.
     * @paramLabel perform
     */
    onAppear<View>(perform: (param0: void)=> void): some;
    /**
     * Adds an action to perform after this view disappears.
     * @paramLabel perform
     */
    onDisappear<View>(perform: (param0: void)=> void): some;
    /**
     * Prevents the view from updating its child view when its new value is the
 
same as its old value.
     */
    equatable<View>(): SwiftUI.EquatableView<View>;
    /**
     * @paramLabel _
     */
    menuStyle<View, S>(param1: S): some;
    /**
     * @paramLabel _
     * @paramLabel including
     */
    gesture<View, T>(param1: T, including: SwiftUI.GestureMask): some;
    /**
     * @paramLabel _
     * @paramLabel including
     */
    highPriorityGesture<View, T>(param1: T, including: SwiftUI.GestureMask): some;
    /**
     * @paramLabel _
     * @paramLabel including
     */
    simultaneousGesture<View, T>(param1: T, including: SwiftUI.GestureMask): some;
    /**
     * Presents a system interface for allowing the user to import an existing
 
file.
     * @paramLabel isPresented
     * @paramLabel allowedContentTypes
     * @paramLabel onCompletion
     */
    fileImporter<View>(isPresented: SwiftUI.Binding<Swift.Bool>, allowedContentTypes: UniformTypeIdentifiers.UTType[], onCompletion: (param0: (Swift.Result<Foundation.URL, Error>))=> void): some;
    /**
     * Presents a system interface for allowing the user to import an existing
 
file.
     * @paramLabel isPresented
     * @paramLabel allowedContentTypes
     * @paramLabel allowsMultipleSelection
     * @paramLabel onCompletion
     */
    fileImporter<View>(isPresented: SwiftUI.Binding<Swift.Bool>, allowedContentTypes: UniformTypeIdentifiers.UTType[], allowsMultipleSelection: Swift.Bool, onCompletion: (param0: (Swift.Result<Error>))=> void): some;
    /**
     * @paramLabel _
     */
    buttonStyle<View, S>(param1: S): some;
    /**
     * @paramLabel key
     * @paramLabel value
     * @paramLabel transform
     */
    transformAnchorPreference<View, A, K>(key: K, value: SwiftUI.Anchor, transform: (param0: [K.Value, SwiftUI.Anchor<A>])=> void): some;
    /**
     * Adds a reason to apply a redaction to this view hierarchy.
     * @paramLabel reason
     */
    redacted<View>(reason: SwiftUI.RedactionReasons): some;
    /**
     * Removes any reason to apply a redaction to this view hierarchy.
     */
    unredacted<View>(): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel _
     * @paramLabel alignment
     */
    background<View, Background>(param1: Background, alignment: SwiftUI.Alignment): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel alignment
     * @paramLabel content
     */
    background<View, V>(alignment: SwiftUI.Alignment, content: (param0: void)=> V): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel ignoresSafeAreaEdges
     */
    background<View>(ignoresSafeAreaEdges: SwiftUI.Edge.Set): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel _
     * @paramLabel ignoresSafeAreaEdges
     */
    background<View, S>(param1: S, ignoresSafeAreaEdges: SwiftUI.Edge.Set): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel in
     * @paramLabel fillStyle
     */
    background<View, S>(_in: S, fillStyle: SwiftUI.FillStyle): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel _
     * @paramLabel in
     * @paramLabel fillStyle
     */
    background<View, S, T>(param1: S, _in: T, fillStyle: SwiftUI.FillStyle): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel in
     * @paramLabel fillStyle
     */
    background<View, S>(_in: S, fillStyle: SwiftUI.FillStyle): some;
    /**
     * Sets the view’s background to the default background style.
     * @paramLabel _
     * @paramLabel in
     * @paramLabel fillStyle
     */
    background<View, S, T>(param1: S, _in: T, fillStyle: SwiftUI.FillStyle): some;
    /**
     * @paramLabel _
     * @paramLabel alignment
     */
    overlay<View, Overlay>(param1: Overlay, alignment: SwiftUI.Alignment): some;
    /**
     * @paramLabel _
     * @paramLabel width
     */
    border<View, S>(param1: S, width: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel alignment
     * @paramLabel content
     */
    overlay<View, V>(alignment: SwiftUI.Alignment, content: (param0: void)=> V): some;
    /**
     * @paramLabel _
     * @paramLabel ignoresSafeAreaEdges
     */
    overlay<View, S>(param1: S, ignoresSafeAreaEdges: SwiftUI.Edge.Set): some;
    /**
     * @paramLabel _
     * @paramLabel in
     * @paramLabel fillStyle
     */
    overlay<View, S, T>(param1: S, _in: T, fillStyle: SwiftUI.FillStyle): some;
    /**
     * Constrains this view’s dimensions to the aspect ratio of the given size.
     * @paramLabel _
     * @paramLabel contentMode
     */
    aspectRatio<View>(param1: CoreGraphics.CGFloat, contentMode: SwiftUI.ContentMode): some;
    /**
     * Constrains this view’s dimensions to the aspect ratio of the given size.
     * @paramLabel _
     * @paramLabel contentMode
     */
    aspectRatio<View>(param1: CoreFoundation.CGSize, contentMode: SwiftUI.ContentMode): some;
    /**
     * Scales this view to fit its parent.
     */
    scaledToFit<View>(): some;
    /**
     * Scales this view to fill its parent.
     */
    scaledToFill<View>(): some;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<View>(param1: SwiftUI.AccessibilityCustomContentKey, param2: SwiftUI.Text, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<View>(param1: SwiftUI.AccessibilityCustomContentKey, param2: SwiftUI.LocalizedStringKey, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<View, V>(param1: SwiftUI.AccessibilityCustomContentKey, param2: V, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<View>(param1: SwiftUI.Text, param2: SwiftUI.Text, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<View>(param1: SwiftUI.LocalizedStringKey, param2: SwiftUI.Text, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<View>(param1: SwiftUI.LocalizedStringKey, param2: SwiftUI.LocalizedStringKey, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<View, V>(param1: SwiftUI.LocalizedStringKey, param2: V, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Fixes this view at its ideal size in the specified dimensions.
     * @paramLabel horizontal
     * @paramLabel vertical
     */
    fixedSize<View>(horizontal: Swift.Bool, vertical: Swift.Bool): some;
    /**
     * Fixes this view at its ideal size in the specified dimensions.
     */
    fixedSize<View>(): some;
    /**
     * @paramLabel menuItems
     */
    contextMenu<View, MenuItems>(menuItems: (param0: void)=> MenuItems): some;
    /**
     * @paramLabel menuItems
     * @paramLabel preview
     */
    contextMenu<View, M, P>(menuItems: (param0: void)=> M, preview: (param0: void)=> P): some;
    /**
     * @paramLabel _
     */
    contextMenu<View, MenuItems>(param1: SwiftUI.ContextMenu<MenuItems>): some;
    /**
     * Sets a limit for the number of lines text can occupy in this view.
     * @paramLabel _
     */
    lineLimit<View>(param1: Swift.Int): some;
    /**
     * Sets a limit for the number of lines text can occupy in this view.
     * @paramLabel _
     */
    lineLimit<View>(param1: Swift.PartialRangeFrom<Swift.Int>): some;
    /**
     * Sets a limit for the number of lines text can occupy in this view.
     * @paramLabel _
     */
    lineLimit<View>(param1: Swift.PartialRangeThrough<Swift.Int>): some;
    /**
     * Sets a limit for the number of lines text can occupy in this view.
     * @paramLabel _
     */
    lineLimit<View>(param1: Swift.ClosedRange<Swift.Int>): some;
    /**
     * Sets a limit for the number of lines text can occupy in this view.
     * @paramLabel _
     * @paramLabel reservesSpace
     */
    lineLimit<View>(param1: Swift.Int, reservesSpace: Swift.Bool): some;
    /**
     * Sets the header prominence for this view.
     * @paramLabel _
     */
    headerProminence<View>(param1: SwiftUI.Prominence): some;
    /**
     * @paramLabel _
     */
    pickerStyle<View, S>(param1: S): some;
    /**
     * Sets the menu indicator visibility for controls within this view.
     * @paramLabel _
     */
    menuIndicator<View>(param1: SwiftUI.Visibility): some;
    /**
     * Adds a different padding amount to each edge of this view.
     * @paramLabel _
     */
    padding<View>(param1: SwiftUI.EdgeInsets): some;
    /**
     * Adds a different padding amount to each edge of this view.
     * @paramLabel _
     * @paramLabel _
     */
    padding<View>(param1: SwiftUI.Edge.Set, param2: CoreGraphics.CGFloat): some;
    /**
     * Adds a different padding amount to each edge of this view.
     * @paramLabel _
     */
    padding<View>(param1: CoreGraphics.CGFloat): some;
    /**
     * Adds a specified kind of padding to the specified edges of this view
 
using an amount that’s appropriate for the current scene.
     * @paramLabel _
     */
    scenePadding<View>(param1: SwiftUI.Edge.Set): some;
    /**
     * Adds a specified kind of padding to the specified edges of this view
 
using an amount that’s appropriate for the current scene.
     * @paramLabel _
     * @paramLabel edges
     */
    scenePadding<View>(param1: SwiftUI.ScenePadding, edges: SwiftUI.Edge.Set): some;
    /**
     * Offset this view by the specified horizontal and vertical distances.
     * @paramLabel _
     */
    offset<View>(param1: CoreFoundation.CGSize): some;
    /**
     * Offset this view by the specified horizontal and vertical distances.
     * @paramLabel x
     * @paramLabel y
     */
    offset<View>(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     * @paramLabel scopes
     */
    searchScopes<View, V, S>(param1: SwiftUI.Binding<V>, scopes: (param0: void)=> S): some;
    /**
     * Sets the view’s vertical alignment.
     * @paramLabel _
     * @paramLabel computeValue
     */
    alignmentGuide<View>(param1: SwiftUI.HorizontalAlignment, computeValue: (param0: (SwiftUI.ViewDimensions))=> CoreGraphics.CGFloat): some;
    /**
     * Sets the view’s vertical alignment.
     * @paramLabel _
     * @paramLabel computeValue
     */
    alignmentGuide<View>(param1: SwiftUI.VerticalAlignment, computeValue: (param0: (SwiftUI.ViewDimensions))=> CoreGraphics.CGFloat): some;
    /**
     * @paramLabel forSelectionType
     * @paramLabel menu
     * @paramLabel primaryAction
     */
    contextMenu<View, I, M>(forSelectionType: I, menu: (param0: (Swift.Set<I>))=> M, primaryAction: (param0: (Swift.Set<I>))=> void): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel actions
     */
    confirmationDialog<View, A>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, actions: (param0: void)=> A): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel actions
     */
    confirmationDialog<View, S, A>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, actions: (param0: void)=> A): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel actions
     */
    confirmationDialog<View, A>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, actions: (param0: void)=> A): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel actions
     * @paramLabel message
     */
    confirmationDialog<View, A, M>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, actions: (param0: void)=> A, message: (param0: void)=> M): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel actions
     * @paramLabel message
     */
    confirmationDialog<View, S, A, M>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, actions: (param0: void)=> A, message: (param0: void)=> M): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel actions
     * @paramLabel message
     */
    confirmationDialog<View, A, M>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, actions: (param0: void)=> A, message: (param0: void)=> M): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel presenting
     * @paramLabel actions
     */
    confirmationDialog<View, A, T>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, presenting: T, actions: (param0: (T))=> A): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel presenting
     * @paramLabel actions
     */
    confirmationDialog<View, S, A, T>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, presenting: T, actions: (param0: (T))=> A): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel presenting
     * @paramLabel actions
     */
    confirmationDialog<View, A, T>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, presenting: T, actions: (param0: (T))=> A): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel presenting
     * @paramLabel actions
     * @paramLabel message
     */
    confirmationDialog<View, A, M, T>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, presenting: T, actions: (param0: (T))=> A, message: (param0: (T))=> M): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel presenting
     * @paramLabel actions
     * @paramLabel message
     */
    confirmationDialog<View, S, A, M, T>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, presenting: T, actions: (param0: (T))=> A, message: (param0: (T))=> M): some;
    /**
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel titleVisibility
     * @paramLabel presenting
     * @paramLabel actions
     * @paramLabel message
     */
    confirmationDialog<View, A, M, T>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, titleVisibility: SwiftUI.Visibility, presenting: T, actions: (param0: (T))=> A, message: (param0: (T))=> M): some;
    /**
     * Positions the center of this view at the specified coordinates in its
 
parent’s coordinate space.
     * @paramLabel _
     */
    position<View>(param1: CoreFoundation.CGPoint): some;
    /**
     * Positions the center of this view at the specified coordinates in its
 
parent’s coordinate space.
     * @paramLabel x
     * @paramLabel y
     */
    position<View>(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): some;
    /**
     * Sets a flexible, preferred width for the column containing this view.
     * @paramLabel _
     */
    navigationSplitViewColumnWidth<View>(param1: CoreGraphics.CGFloat): some;
    /**
     * Sets a flexible, preferred width for the column containing this view.
     * @paramLabel min
     * @paramLabel ideal
     * @paramLabel max
     */
    navigationSplitViewColumnWidth<View>(min: CoreGraphics.CGFloat, ideal: CoreGraphics.CGFloat, max: CoreGraphics.CGFloat): some;
    /**
     * Uses the string you specify to identify the view.
     * @paramLabel _
     */
    accessibilityIdentifier<View>(param1: Swift.String): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Changes the view’s proposed area to extend outside the screen’s safe
 
areas.
     * @paramLabel _
     */
    edgesIgnoringSafeArea<View>(param1: SwiftUI.Edge.Set): some;
    /**
     * Expands the view out of its safe area.
     * @paramLabel _
     * @paramLabel edges
     */
    ignoresSafeArea<View>(param1: SwiftUI.SafeAreaRegions, edges: SwiftUI.Edge.Set): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    environment<View, V>(param1: Swift.WritableKeyPath<SwiftUI.EnvironmentValues, V>, param2: V): some;
    /**
     * Controls the display order of overlapping views.
     * @paramLabel _
     */
    zIndex<View>(param1: Swift.Double): some;
    /**
     * Sets the color of the foreground elements displayed by this view.
     * @paramLabel _
     */
    foregroundColor<View>(param1: SwiftUI.Color): some;
    /**
     * Associates a fully formed string with the value of this view.
     * @paramLabel _
     */
    searchCompletion<View>(param1: Swift.String): some;
    /**
     * Associates a fully formed string with the value of this view.
     * @paramLabel _
     */
    searchCompletion<View, T>(param1: T): some;
    /**
     * Configures how to display search suggestions within this view.
     * @paramLabel _
     * @paramLabel for
     */
    searchSuggestions<View>(param1: SwiftUI.Visibility, _for: SwiftUI.SearchSuggestionsPlacement.Set): some;
    /**
     * @paramLabel key
     * @paramLabel value
     */
    layoutValue<View, K>(key: K, value: K.Value): some;
    /**
     * Applies an affine transformation to this view’s rendered output.
     * @paramLabel _
     */
    transformEffect<View>(param1: CoreFoundation.CGAffineTransform): some;
    /**
     * Presents an action sheet when a given condition is true.
     * @paramLabel item
     * @paramLabel content
     */
    actionSheet<View, T>(item: SwiftUI.Binding, content: (param0: (T))=> SwiftUI.ActionSheet): some;
    /**
     * Presents an action sheet when a given condition is true.
     * @paramLabel isPresented
     * @paramLabel content
     */
    actionSheet<View>(isPresented: SwiftUI.Binding<Swift.Bool>, content: (param0: void)=> SwiftUI.ActionSheet): some;
    /**
     * Adds a condition that controls whether users can interact with this
 
view.
     * @paramLabel _
     */
    disabled<View>(param1: Swift.Bool): some;
    /**
     * Sets the accent color for this view and the views it contains.
     * @paramLabel _
     */
    accentColor<View>(param1: SwiftUI.Color): some;
    /**
     * Rotates this view’s rendered output around the specified point.
     * @paramLabel _
     * @paramLabel anchor
     */
    rotationEffect<View>(param1: SwiftUI.Angle, anchor: SwiftUI.UnitPoint): some;
    /**
     * Scales this view’s rendered output by the given horizontal and vertical
 
amounts, relative to an anchor point.
     * @paramLabel _
     * @paramLabel anchor
     */
    scaleEffect<View>(param1: CoreFoundation.CGSize, anchor: SwiftUI.UnitPoint): some;
    /**
     * Scales this view’s rendered output by the given horizontal and vertical
 
amounts, relative to an anchor point.
     * @paramLabel _
     * @paramLabel anchor
     */
    scaleEffect<View>(param1: CoreGraphics.CGFloat, anchor: SwiftUI.UnitPoint): some;
    /**
     * Scales this view’s rendered output by the given horizontal and vertical
 
amounts, relative to an anchor point.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel anchor
     */
    scaleEffect<View>(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, anchor: SwiftUI.UnitPoint): some;
    /**
     * Sets the priority by which a parent layout should apportion space to
 
this child.
     * @paramLabel _
     */
    layoutPriority<View>(param1: Swift.Double): some;
    /**
     * Applies a Gaussian blur to this view.
     * @paramLabel radius
     * @paramLabel opaque
     */
    blur<View>(radius: CoreGraphics.CGFloat, opaque: Swift.Bool): some;
    /**
     * Specifies the preferred visibility of backgrounds on a bar managed by
 
SwiftUI.
     * @paramLabel _
     * @paramLabel for
     */
    toolbarBackground<View, S>(param1: S, _for: SwiftUI.ToolbarPlacement[]): some;
    /**
     * Specifies the preferred visibility of backgrounds on a bar managed by
 
SwiftUI.
     * @paramLabel _
     * @paramLabel for
     */
    toolbarBackground<View>(param1: SwiftUI.Visibility, _for: SwiftUI.ToolbarPlacement[]): some;
    /**
     * Specifies the preferred color scheme of a bar managed by SwiftUI.
     * @paramLabel _
     * @paramLabel for
     */
    toolbarColorScheme<View>(param1: SwiftUI.ColorScheme, _for: SwiftUI.ToolbarPlacement[]): some;
    /**
     * Specifies the visibility of a bar managed by SwiftUI.
     * @paramLabel _
     * @paramLabel for
     */
    toolbar<View>(param1: SwiftUI.Visibility, _for: SwiftUI.ToolbarPlacement[]): some;
    /**
     * Brightens this view by the specified amount.
     * @paramLabel _
     */
    brightness<View>(param1: Swift.Double): some;
    /**
     * Inverts the colors in this view.
     */
    colorInvert<View>(): some;
    /**
     * Adds a color multiplication effect to this view.
     * @paramLabel _
     */
    colorMultiply<View>(param1: SwiftUI.Color): some;
    /**
     * Sets the contrast and separation between similar colors in this view.
     * @paramLabel _
     */
    contrast<View>(param1: Swift.Double): some;
    /**
     * Configures how to display search suggestions within this view.
     * @paramLabel _
     */
    searchSuggestions<View, S>(param1: (param0: void)=> S): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel suggestions
     */
    searchable<View, S>(text: SwiftUI.Binding<Swift.String>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.Text, suggestions: (param0: void)=> S): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel suggestions
     */
    searchable<View, S>(text: SwiftUI.Binding<Swift.String>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.LocalizedStringKey, suggestions: (param0: void)=> S): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel suggestions
     */
    searchable<View, V, S>(text: SwiftUI.Binding<Swift.String>, placement: SwiftUI.SearchFieldPlacement, prompt: S, suggestions: (param0: void)=> V): some;
    /**
     * Adds a grayscale effect to this view.
     * @paramLabel _
     */
    grayscale<View>(param1: Swift.Double): some;
    /**
     * Applies a hue rotation effect to this view.
     * @paramLabel _
     */
    hueRotation<View>(param1: SwiftUI.Angle): some;
    /**
     * Sets the preferred color scheme for this presentation.
     * @paramLabel _
     */
    preferredColorScheme<View>(param1: SwiftUI.ColorScheme): some;
    /**
     * Adds a luminance to alpha effect to this view.
     */
    luminanceToAlpha<View>(): some;
    /**
     * Adjusts the color saturation of this view.
     * @paramLabel _
     */
    saturation<View>(param1: Swift.Double): some;
    /**
     * Sets a tag that you use for tracking interactivity.
     * @paramLabel _
     */
    interactionActivityTrackingTag<View>(param1: Swift.String): some;
    /**
     * Associates a transition with the view.
     * @paramLabel _
     */
    transition<View>(param1: SwiftUI.AnyTransition): some;
    /**
     * Adds an action to perform when this view recognizes a tap gesture,
 
and provides the action with the location of the interaction.
     * @paramLabel count
     * @paramLabel coordinateSpace
     * @paramLabel perform
     */
    onTapGesture<View>(count: Swift.Int, coordinateSpace: SwiftUI.CoordinateSpace, perform: (param0: (CoreFoundation.CGPoint))=> void): some;
    /**
     * Sets the transparency of this view.
     * @paramLabel _
     */
    opacity<View>(param1: Swift.Double): some;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel<View>(param1: SwiftUI.Text): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel<View>(param1: SwiftUI.LocalizedStringKey): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel<View, S>(param1: S): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * @paramLabel _
     */
    labeledContentStyle<View, S>(param1: S): some;
    /**
     * Applies the given animation to all animatable values within this view.
     * @paramLabel _
     * @paramLabel value
     */
    animation<View, V>(param1: SwiftUI.Animation, value: V): some;
    /**
     * Applies the given animation to all animatable values within this view.
     * @paramLabel _
     */
    animation<View>(param1: SwiftUI.Animation): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel actions
     */
    alert<View, A>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, actions: (param0: void)=> A): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel actions
     */
    alert<View, S, A>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, actions: (param0: void)=> A): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel actions
     */
    alert<View, A>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, actions: (param0: void)=> A): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel actions
     * @paramLabel message
     */
    alert<View, A, M>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, actions: (param0: void)=> A, message: (param0: void)=> M): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel actions
     * @paramLabel message
     */
    alert<View, S, A, M>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, actions: (param0: void)=> A, message: (param0: void)=> M): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel actions
     * @paramLabel message
     */
    alert<View, A, M>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, actions: (param0: void)=> A, message: (param0: void)=> M): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel presenting
     * @paramLabel actions
     */
    alert<View, A, T>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, presenting: T, actions: (param0: (T))=> A): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel presenting
     * @paramLabel actions
     */
    alert<View, S, A, T>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, presenting: T, actions: (param0: (T))=> A): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel presenting
     * @paramLabel actions
     */
    alert<View, A, T>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, presenting: T, actions: (param0: (T))=> A): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel presenting
     * @paramLabel actions
     * @paramLabel message
     */
    alert<View, A, M, T>(param1: SwiftUI.LocalizedStringKey, isPresented: SwiftUI.Binding<Swift.Bool>, presenting: T, actions: (param0: (T))=> A, message: (param0: (T))=> M): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel presenting
     * @paramLabel actions
     * @paramLabel message
     */
    alert<View, S, A, M, T>(param1: S, isPresented: SwiftUI.Binding<Swift.Bool>, presenting: T, actions: (param0: (T))=> A, message: (param0: (T))=> M): some;
    /**
     * Presents an alert to the user.
     * @paramLabel _
     * @paramLabel isPresented
     * @paramLabel presenting
     * @paramLabel actions
     * @paramLabel message
     */
    alert<View, A, M, T>(param1: SwiftUI.Text, isPresented: SwiftUI.Binding<Swift.Bool>, presenting: T, actions: (param0: (T))=> A, message: (param0: (T))=> M): some;
    /**
     * Presents an alert to the user.
     * @paramLabel isPresented
     * @paramLabel error
     * @paramLabel actions
     */
    alert<View, E, A>(isPresented: SwiftUI.Binding<Swift.Bool>, error: E, actions: (param0: void)=> A): some;
    /**
     * Presents an alert to the user.
     * @paramLabel isPresented
     * @paramLabel error
     * @paramLabel actions
     * @paramLabel message
     */
    alert<View, E, A, M>(isPresented: SwiftUI.Binding<Swift.Bool>, error: E, actions: (param0: (E))=> A, message: (param0: (E))=> M): some;
    /**
     * @paramLabel _
     */
    tag<View, V>(param1: V): some;
    /**
     * Sets the display mode for the separator associated with this specific row.
     * @paramLabel _
     * @paramLabel edges
     */
    listRowSeparator<View>(param1: SwiftUI.Visibility, edges: SwiftUI.VerticalEdge.Set): some;
    /**
     * Sets the tint color associated with a row.
     * @paramLabel _
     * @paramLabel edges
     */
    listRowSeparatorTint<View>(param1: SwiftUI.Color, edges: SwiftUI.VerticalEdge.Set): some;
    /**
     * Sets whether to hide the separator associated with a list section.
     * @paramLabel _
     * @paramLabel edges
     */
    listSectionSeparator<View>(param1: SwiftUI.Visibility, edges: SwiftUI.VerticalEdge.Set): some;
    /**
     * Sets the tint color associated with a section.
     * @paramLabel _
     * @paramLabel edges
     */
    listSectionSeparatorTint<View>(param1: SwiftUI.Color, edges: SwiftUI.VerticalEdge.Set): some;
    /**
     * Specifies whether to hide this view from system accessibility features.
     * @paramLabel _
     */
    accessibilityHidden<View>(param1: Swift.Bool): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the blend mode for compositing this view with overlapping views.
     * @paramLabel _
     */
    blendMode<View>(param1: SwiftUI.BlendMode): some;
    /**
     * @paramLabel _
     */
    listRowBackground<View, V>(param1: V): some;
    /**
     * Composites this view’s contents into an offscreen image before final
 
display.
     * @paramLabel opaque
     * @paramLabel colorMode
     */
    drawingGroup<View>(opaque: Swift.Bool, colorMode: SwiftUI.ColorRenderingMode): some;
    /**
     * Wraps this view in a compositing group.
     */
    compositingGroup<View>(): some;
    /**
     * Overrides the device for a preview.
     * @paramLabel _
     */
    previewDevice<View>(param1: SwiftUI.PreviewDevice): some;
    /**
     * Overrides the size of the container for the preview.
     * @paramLabel _
     */
    previewLayout<View>(param1: SwiftUI.PreviewLayout): some;
    /**
     * Sets a user visible name to show in the canvas for a preview.
     * @paramLabel _
     */
    previewDisplayName<View>(param1: Swift.String): some;
    /**
     * @paramLabel _
     */
    previewContext<View, C>(param1: C): some;
    /**
     * Overrides the orientation of the preview.
     * @paramLabel _
     */
    previewInterfaceOrientation<View>(param1: SwiftUI.InterfaceOrientation): some;
    /**
     * @paramLabel _
     */
    navigationSplitViewStyle<View, S>(param1: S): some;
    /**
     * @paramLabel key
     * @paramLabel value
     * @paramLabel transform
     */
    anchorPreference<View, A, K>(key: K, value: SwiftUI.Anchor, transform: (param0: (SwiftUI.Anchor<A>))=> K.Value): some;
    /**
     * @paramLabel _
     */
    tableStyle<View, S>(param1: S): some;
    /**
     * @paramLabel _
     * @paramLabel style
     */
    clipShape<View, S>(param1: S, style: SwiftUI.FillStyle): some;
    /**
     * Clips this view to its bounding rectangular frame.
     * @paramLabel antialiased
     */
    clipped<View>(antialiased: Swift.Bool): some;
    /**
     * Clips this view to its bounding frame, with the specified corner radius.
     * @paramLabel _
     * @paramLabel antialiased
     */
    cornerRadius<View>(param1: CoreGraphics.CGFloat, antialiased: Swift.Bool): some;
    /**
     * Adds a shadow to this view.
     * @paramLabel color
     * @paramLabel radius
     * @paramLabel x
     * @paramLabel y
     */
    shadow<View>(color: SwiftUI.Color, radius: CoreGraphics.CGFloat, x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): some;
    /**
     * Sets the rename action in the environment to update focus state.
     * @paramLabel _
     */
    renameAction<View>(param1: SwiftUI.FocusState): some;
    /**
     * Sets the rename action in the environment to update focus state.
     * @paramLabel _
     */
    renameAction<View>(param1: (param0: void)=> void): some;
    /**
     * @paramLabel _
     */
    toggleStyle<View, S>(param1: S): some;
    /**
     * Scales images within the view according to one of the relative sizes
 
available including small, medium, and large images sizes.
     * @paramLabel _
     */
    imageScale<View>(param1: SwiftUI.Image.Scale): some;
    /**
     * Sets the default font for text in this view.
     * @paramLabel _
     */
    font<View>(param1: SwiftUI.Font): some;
    /**
     * Modifies the fonts of all child views to use fixed-width digits, if
 
possible, while leaving other characters proportionally spaced.
     */
    monospacedDigit<View>(): some;
    /**
     * Modifies the fonts of all child views to use the fixed-width variant of
 
the current font, if possible.
     * @paramLabel _
     */
    monospaced<View>(param1: Swift.Bool): some;
    /**
     * Sets the font weight of the text in this view.
     * @paramLabel _
     */
    fontWeight<View>(param1: SwiftUI.Font.Weight): some;
    /**
     * @paramLabel _
     */
    fontWidth<View>(param1: SwiftUI.Font.Width): some;
    /**
     * Applies a bold font weight to the text in this view.
     * @paramLabel _
     */
    bold<View>(param1: Swift.Bool): some;
    /**
     * Applies italics to the text in this view.
     * @paramLabel _
     */
    italic<View>(param1: Swift.Bool): some;
    /**
     * Sets the font design of the text in this view.
     * @paramLabel _
     */
    fontDesign<View>(param1: SwiftUI.Font.Design): some;
    /**
     * Sets the spacing, or kerning, between characters for the text in this view.
     * @paramLabel _
     */
    kerning<View>(param1: CoreGraphics.CGFloat): some;
    /**
     * Sets the tracking for the text in this view.
     * @paramLabel _
     */
    tracking<View>(param1: CoreGraphics.CGFloat): some;
    /**
     * Sets the vertical offset for the text relative to its baseline
 
in this view.
     * @paramLabel _
     */
    baselineOffset<View>(param1: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     */
    formStyle<View, S>(param1: S): some;
    /**
     * Sets the visibility of scroll indicators within this view.
     * @paramLabel _
     * @paramLabel axes
     */
    scrollIndicators<View>(param1: SwiftUI.ScrollIndicatorVisibility, axes: SwiftUI.Axis.Set): some;
    /**
     * Disables or enables scrolling in scrollable views.
     * @paramLabel _
     */
    scrollDisabled<View>(param1: Swift.Bool): some;
    /**
     * Configures the behavior in which scrollable content interacts with
 
the software keyboard.
     * @paramLabel _
     */
    scrollDismissesKeyboard<View>(param1: SwiftUI.ScrollDismissesKeyboardMode): some;
    /**
     * Positions this view within an invisible frame.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel alignment
     */
    frame<View>(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat, alignment: SwiftUI.Alignment): some;
    /**
     * Positions this view within an invisible frame.
     */
    frame<View>(): some;
    /**
     * Positions this view within an invisible frame.
     * @paramLabel minWidth
     * @paramLabel idealWidth
     * @paramLabel maxWidth
     * @paramLabel minHeight
     * @paramLabel idealHeight
     * @paramLabel maxHeight
     * @paramLabel alignment
     */
    frame<View>(minWidth: CoreGraphics.CGFloat, idealWidth: CoreGraphics.CGFloat, maxWidth: CoreGraphics.CGFloat, minHeight: CoreGraphics.CGFloat, idealHeight: CoreGraphics.CGFloat, maxHeight: CoreGraphics.CGFloat, alignment: SwiftUI.Alignment): some;
    /**
     * @paramLabel _
     */
    groupBoxStyle<View, S>(param1: S): some;
    /**
     * @paramLabel _
     */
    tabItem<View, V>(param1: (param0: void)=> V): some;
    /**
     * @paramLabel item
     * @paramLabel attachmentAnchor
     * @paramLabel arrowEdge
     * @paramLabel content
     */
    popover<View, Item, Content>(item: SwiftUI.Binding, attachmentAnchor: SwiftUI.PopoverAttachmentAnchor, arrowEdge: SwiftUI.Edge, content: (param0: (Item))=> Content): some;
    /**
     * @paramLabel isPresented
     * @paramLabel attachmentAnchor
     * @paramLabel arrowEdge
     * @paramLabel content
     */
    popover<View, Content>(isPresented: SwiftUI.Binding<Swift.Bool>, attachmentAnchor: SwiftUI.PopoverAttachmentAnchor, arrowEdge: SwiftUI.Edge, content: (param0: void)=> Content): some;
    /**
     * @paramLabel _
     */
    labelStyle<View, S>(param1: S): some;
    /**
     * Adds an action to perform when the user moves the pointer over or away
 
from the view’s frame.
     * @paramLabel perform
     */
    onHover<View>(perform: (param0: (Swift.Bool))=> void): some;
    /**
     * @paramLabel _
     */
    accessibilityChartDescriptor<View, R>(param1: R): some;
    /**
     * Applies a pointer hover effect to the view.
     * @paramLabel _
     */
    hoverEffect<View>(param1: SwiftUI.HoverEffect): some;
    /**
     * Hides this view unconditionally.
     */
    hidden<View>(): some;
    /**
     * Specifies the visibility of the background for scrollable views within
 
this view.
     * @paramLabel _
     */
    scrollContentBackground<View>(param1: SwiftUI.Visibility): some;
    /**
     * Configures the view’s document for purposes of navigation.
     * @paramLabel _
     */
    navigationDocument<View, D>(param1: D): some;
    /**
     * Configures the view’s document for purposes of navigation.
     * @paramLabel _
     * @paramLabel preview
     */
    navigationDocument<View, D>(param1: D, preview: SwiftUI.SharePreview<Swift.Never, Swift.Never>): some;
    /**
     * Configures the view’s document for purposes of navigation.
     * @paramLabel _
     * @paramLabel preview
     */
    navigationDocument<View, D, I>(param1: D, preview: SwiftUI.SharePreview<Swift.Never, I>): some;
    /**
     * Configures the view’s document for purposes of navigation.
     * @paramLabel _
     * @paramLabel preview
     */
    navigationDocument<View, D, I>(param1: D, preview: SwiftUI.SharePreview<I, Swift.Never>): some;
    /**
     * Configures the view’s document for purposes of navigation.
     * @paramLabel _
     * @paramLabel preview
     */
    navigationDocument<View, D, I1, I2>(param1: D, preview: SwiftUI.SharePreview<I1, I2>): some;
    /**
     * Configures the view’s document for purposes of navigation.
     * @paramLabel _
     */
    navigationDocument<View>(param1: Foundation.URL): some;
    /**
     * Modifies this view by binding its accessibility element’s focus state
 
to the given boolean state value.
     * @paramLabel _
     * @paramLabel equals
     */
    accessibilityFocused<View, Value>(param1: SwiftUI.AccessibilityFocusState, equals: Value): some;
    /**
     * Modifies this view by binding its accessibility element’s focus state
 
to the given boolean state value.
     * @paramLabel _
     */
    accessibilityFocused<View>(param1: SwiftUI.AccessibilityFocusState): some;
    /**
     * Sets the keyboard type for this view.
     * @paramLabel _
     */
    keyboardType<View>(param1: UIKit.UIKeyboardType): some;
    /**
     * Sets whether to apply auto-capitalization to this view.
     * @paramLabel _
     */
    autocapitalization<View>(param1: UIKit.UITextAutocapitalizationType): some;
    /**
     * Sets how often the shift key in the keyboard is automatically enabled.
     * @paramLabel _
     */
    textInputAutocapitalization<View>(param1: SwiftUI.TextInputAutocapitalization): some;
    /**
     * Sets the Dynamic Type size within the view to the given value.
     * @paramLabel _
     */
    dynamicTypeSize<View>(param1: SwiftUI.DynamicTypeSize): some;
    /**
     * Sets the Dynamic Type size within the view to the given value.
     * @paramLabel _
     */
    dynamicTypeSize<View, T>(param1: T): some;
    /**
     * @paramLabel id
     * @paramLabel in
     * @paramLabel properties
     * @paramLabel anchor
     * @paramLabel isSource
     */
    matchedGeometryEffect<View, ID>(id: ID, _in: SwiftUI.Namespace.ID, properties: SwiftUI.MatchedGeometryProperties, anchor: SwiftUI.UnitPoint, isSource: Swift.Bool): some;
    /**
     * Adds an action to perform when the user submits a value to this view.
     * @paramLabel of
     * @paramLabel _
     */
    onSubmit<View>(of: SwiftUI.SubmitTriggers, param2: (param0: void)=> void): some;
    /**
     * Prevents submission triggers originating from this view to invoke
 
a submission action configured by a submission modifier higher up
 
in the view hierarchy.
     * @paramLabel _
     */
    submitScope<View>(param1: Swift.Bool): some;
    /**
     * @paramLabel _
     * @paramLabel perform
     */
    onPreferenceChange<View, K, K.Value>(param1: K, perform: (param0: (K.Value))=> void): some;
    /**
     * @paramLabel _
     */
    navigationViewStyle<View, S>(param1: S): some;
    /**
     * @paramLabel _
     */
    listStyle<View, S>(param1: S): some;
    /**
     * Sets the rendering mode for symbol images within this view.
     * @paramLabel _
     */
    symbolRenderingMode<View>(param1: SwiftUI.SymbolRenderingMode): some;
    /**
     * Explicitly set whether this Accessibility element responds to user
 
interaction and would thus be interacted with by technologies such as
 
Switch Control, Voice Control or Full Keyboard Access.
     * @paramLabel _
     */
    accessibilityRespondsToUserInteraction<View>(param1: Swift.Bool): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Marks this view as refreshable.
     * @paramLabel action
     */
    refreshable<View>(action: (param0: void)=> void): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    transformPreference<View, K>(param1: K, param2: (param0: (K.Value))=> void): some;
    /**
     * Sets the screen edge from which you want your gesture to take
 
precedence over the system gesture.
     * @paramLabel on
     */
    defersSystemGestures<View>(on: SwiftUI.Edge.Set): some;
    /**
     * @paramLabel _
     */
    textSelection<View, S>(param1: S): some;
    /**
     * Sets whether this view mirrors its contents horizontally when the layout
 
direction is right-to-left.
     * @paramLabel _
     */
    flipsForRightToLeftLayoutDirection<View>(param1: Swift.Bool): some;
    /**
     * Sets the text content type for this view, which the system uses to offer
 
suggestions while the user enters text on a watchOS device.
     * @paramLabel _
     */
    textContentType<View>(param1: UIKit.UITextContentType): some;
    /**
     * Sets whether VoiceOver should always speak all punctuation in the text view.
     * @paramLabel _
     */
    speechAlwaysIncludesPunctuation<View>(param1: Swift.Bool): some;
    /**
     * Sets whether VoiceOver should speak the contents of the text view character by character.
     * @paramLabel _
     */
    speechSpellsOutCharacters<View>(param1: Swift.Bool): some;
    /**
     * Raises or lowers the pitch of spoken text.
     * @paramLabel _
     */
    speechAdjustedPitch<View>(param1: Swift.Double): some;
    /**
     * Controls whether to queue pending announcements behind existing speech rather than
 
interrupting speech in progress.
     * @paramLabel _
     */
    speechAnnouncementsQueued<View>(param1: Swift.Bool): some;
    /**
     * Programmatically presents the find and replace interface for text
 
editor views.
     * @paramLabel isPresented
     */
    findNavigator<View>(isPresented: SwiftUI.Binding<Swift.Bool>): some;
    /**
     * Prevents find and replace operations in a text editor.
     * @paramLabel _
     */
    findDisabled<View>(param1: Swift.Bool): some;
    /**
     * Prevents replace operations in a text editor.
     * @paramLabel _
     */
    replaceDisabled<View>(param1: Swift.Bool): some;
    /**
     * Hides the labels of any controls contained within this view.
     */
    labelsHidden<View>(): some;
    /**
     * @paramLabel edge
     * @paramLabel allowsFullSwipe
     * @paramLabel content
     */
    swipeActions<View, T>(edge: SwiftUI.HorizontalEdge, allowsFullSwipe: Swift.Bool, content: (param0: void)=> T): some;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel eoFill
     */
    contentShape<View, S>(param1: SwiftUI.ContentShapeKinds, param2: S, eoFill: Swift.Bool): some;
    /**
     * @paramLabel _
     */
    controlGroupStyle<View, S>(param1: S): some;
    /**
     * Defines a keyboard shortcut and assigns it to the modified control.
     * @paramLabel _
     * @paramLabel modifiers
     */
    keyboardShortcut<View>(param1: SwiftUI.KeyEquivalent, modifiers: SwiftUI.EventModifiers): some;
    /**
     * Defines a keyboard shortcut and assigns it to the modified control.
     * @paramLabel _
     */
    keyboardShortcut<View>(param1: SwiftUI.KeyboardShortcut): some;
    /**
     * Defines a keyboard shortcut and assigns it to the modified control.
     * @paramLabel _
     */
    keyboardShortcut<View>(param1: SwiftUI.KeyboardShortcut): some;
    /**
     * Defines a keyboard shortcut and assigns it to the modified control.
     * @paramLabel _
     * @paramLabel modifiers
     * @paramLabel localization
     */
    keyboardShortcut<View>(param1: SwiftUI.KeyEquivalent, modifiers: SwiftUI.EventModifiers, localization: SwiftUI.KeyboardShortcut.Localization): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    focusedValue<View, Value>(param1: Swift.WritableKeyPath<SwiftUI.FocusedValues>, param2: Value): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    focusedValue<View, Value>(param1: Swift.WritableKeyPath<SwiftUI.FocusedValues>, param2: Value): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    focusedSceneValue<View, T>(param1: Swift.WritableKeyPath<SwiftUI.FocusedValues>, param2: T): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    focusedSceneValue<View, T>(param1: Swift.WritableKeyPath<SwiftUI.FocusedValues>, param2: T): some;
    /**
     * Sets the alignment of multiline text in this view.
     * @paramLabel _
     */
    multilineTextAlignment<View>(param1: SwiftUI.TextAlignment): some;
    /**
     * Sets the truncation mode for lines of text that are too long to fit in
 
the available space.
     * @paramLabel _
     */
    truncationMode<View>(param1: SwiftUI.Text.TruncationMode): some;
    /**
     * Sets the amount of space between lines of text in this view.
     * @paramLabel _
     */
    lineSpacing<View>(param1: CoreGraphics.CGFloat): some;
    /**
     * Sets whether text in this view can compress the space between characters
 
when necessary to fit text in a line.
     * @paramLabel _
     */
    allowsTightening<View>(param1: Swift.Bool): some;
    /**
     * Sets the minimum amount that text in this view scales down to fit in the
 
available space.
     * @paramLabel _
     */
    minimumScaleFactor<View>(param1: CoreGraphics.CGFloat): some;
    /**
     * Sets a transform for the case of the text contained in this view when
 
displayed.
     * @paramLabel _
     */
    textCase<View>(param1: SwiftUI.Text.Case): some;
    /**
     * Adds an action to perform when this view recognizes a tap gesture,
 
and provides the action with the location of the interaction.
     * @paramLabel count
     * @paramLabel perform
     */
    onTapGesture<View>(count: Swift.Int, perform: (param0: void)=> void): some;
    /**
     * Applies an underline to the text in this view.
     * @paramLabel _
     * @paramLabel pattern
     * @paramLabel color
     */
    underline<View>(param1: Swift.Bool, pattern: SwiftUI.Text.LineStyle.Pattern, color: SwiftUI.Color): some;
    /**
     * Applies a strikethrough to the text in this view.
     * @paramLabel _
     * @paramLabel pattern
     * @paramLabel color
     */
    strikethrough<View>(param1: Swift.Bool, pattern: SwiftUI.Text.LineStyle.Pattern, color: SwiftUI.Color): some;
    /**
     * Sets the submit label for this view.
     * @paramLabel _
     */
    submitLabel<View>(param1: SwiftUI.SubmitLabel): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel placement
     * @paramLabel prompt
     */
    searchable<View>(text: SwiftUI.Binding<Swift.String>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.Text): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel placement
     * @paramLabel prompt
     */
    searchable<View>(text: SwiftUI.Binding<Swift.String>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.LocalizedStringKey): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel placement
     * @paramLabel prompt
     */
    searchable<View, S>(text: SwiftUI.Binding<Swift.String>, placement: SwiftUI.SearchFieldPlacement, prompt: S): some;
    /**
     * Sets the size for controls within this view.
     * @paramLabel _
     */
    controlSize<View>(param1: SwiftUI.ControlSize): some;
    /**
     * Applies an inset to the rows in a list.
     * @paramLabel _
     */
    listRowInsets<View>(param1: SwiftUI.EdgeInsets): some;
    /**
     * The activation point for an element is the location
 
assistive technologies use to initiate gestures.
     * @paramLabel _
     */
    accessibilityActivationPoint<View>(param1: CoreFoundation.CGPoint): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * The activation point for an element is the location
 
assistive technologies use to initiate gestures.
     * @paramLabel _
     */
    accessibilityActivationPoint<View>(param1: SwiftUI.UnitPoint): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Modifies the view to use a given transition as its method of animating
 
changes to the contents of its views.
     * @paramLabel _
     */
    contentTransition<View>(param1: SwiftUI.ContentTransition): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel tokens
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel token
     */
    searchable<View, C, T, C.Element>(text: SwiftUI.Binding<Swift.String>, tokens: SwiftUI.Binding<C>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.Text, token: (param0: (C.Element))=> T): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel tokens
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel token
     */
    searchable<View, C, T, C.Element>(text: SwiftUI.Binding<Swift.String>, tokens: SwiftUI.Binding<C>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.LocalizedStringKey, token: (param0: (C.Element))=> T): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel tokens
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel token
     */
    searchable<View, C, T, S, C.Element>(text: SwiftUI.Binding<Swift.String>, tokens: SwiftUI.Binding<C>, placement: SwiftUI.SearchFieldPlacement, prompt: S, token: (param0: (C.Element))=> T): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel tokens
     * @paramLabel suggestedTokens
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel token
     */
    searchable<View, C, T, C.Element>(text: SwiftUI.Binding<Swift.String>, tokens: SwiftUI.Binding<C>, suggestedTokens: SwiftUI.Binding<C>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.Text, token: (param0: (C.Element))=> T): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel tokens
     * @paramLabel suggestedTokens
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel token
     */
    searchable<View, C, T, C.Element>(text: SwiftUI.Binding<Swift.String>, tokens: SwiftUI.Binding<C>, suggestedTokens: SwiftUI.Binding<C>, placement: SwiftUI.SearchFieldPlacement, prompt: SwiftUI.LocalizedStringKey, token: (param0: (C.Element))=> T): some;
    /**
     * Marks this view as searchable, which configures the display of a
 
search field.
     * @paramLabel text
     * @paramLabel tokens
     * @paramLabel suggestedTokens
     * @paramLabel placement
     * @paramLabel prompt
     * @paramLabel token
     */
    searchable<View, C, T, S, C.Element>(text: SwiftUI.Binding<Swift.String>, tokens: SwiftUI.Binding<C>, suggestedTokens: SwiftUI.Binding<C>, placement: SwiftUI.SearchFieldPlacement, prompt: S, token: (param0: (C.Element))=> T): some;
    /**
     * Specifies the visibility of a bar managed by SwiftUI.
     * @paramLabel content
     */
    toolbar<View, Content>(content: (param0: void)=> Content): some;
    /**
     * Specifies the visibility of a bar managed by SwiftUI.
     * @paramLabel content
     */
    toolbar<View, Content>(content: (param0: void)=> Content): some;
    /**
     * Specifies the visibility of a bar managed by SwiftUI.
     * @paramLabel id
     * @paramLabel content
     */
    toolbar<View, Content>(id: Swift.String, content: (param0: void)=> Content): some;
    /**
     * @paramLabel edge
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel content
     */
    safeAreaInset<View, V>(edge: SwiftUI.VerticalEdge, alignment: SwiftUI.HorizontalAlignment, spacing: CoreGraphics.CGFloat, content: (param0: void)=> V): some;
    /**
     * @paramLabel edge
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel content
     */
    safeAreaInset<View, V>(edge: SwiftUI.HorizontalEdge, alignment: SwiftUI.VerticalAlignment, spacing: CoreGraphics.CGFloat, content: (param0: void)=> V): some;
    /**
     * @paramLabel _
     */
    backgroundStyle<View, S>(param1: S): some;
    /**
     * Adds an action to perform when the pointer enters, moves within, and
 
exits the view’s bounds.
     * @paramLabel coordinateSpace
     * @paramLabel perform
     */
    onContinuousHover<View>(coordinateSpace: SwiftUI.CoordinateSpace, perform: (param0: (SwiftUI.HoverPhase))=> void): some;
    /**
     * Communicates to the user what happens after performing the view’s
 
action.
     * @paramLabel _
     */
    accessibilityHint<View>(param1: SwiftUI.Text): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets alternate input labels with which users identify a view.
     * @paramLabel _
     */
    accessibilityInputLabels<View>(param1: SwiftUI.Text[]): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Communicates to the user what happens after performing the view’s
 
action.
     * @paramLabel _
     */
    accessibilityHint<View>(param1: SwiftUI.LocalizedStringKey): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Communicates to the user what happens after performing the view’s
 
action.
     * @paramLabel _
     */
    accessibilityHint<View, S>(param1: S): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets alternate input labels with which users identify a view.
     * @paramLabel _
     */
    accessibilityInputLabels<View>(param1: SwiftUI.LocalizedStringKey[]): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets alternate input labels with which users identify a view.
     * @paramLabel _
     */
    accessibilityInputLabels<View, S>(param1: S[]): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel hidden
     */
    accessibility<View>(hidden: Swift.Bool): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel label
     */
    accessibility<View>(label: SwiftUI.Text): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel hint
     */
    accessibility<View>(hint: SwiftUI.Text): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel inputLabels
     */
    accessibility<View>(inputLabels: SwiftUI.Text[]): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel identifier
     */
    accessibility<View>(identifier: Swift.String): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel selectionIdentifier
     */
    accessibility<View>(selectionIdentifier: Swift.AnyHashable): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel sortPriority
     */
    accessibility<View>(sortPriority: Swift.Double): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel activationPoint
     */
    accessibility<View>(activationPoint: CoreFoundation.CGPoint): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel activationPoint
     */
    accessibility<View>(activationPoint: SwiftUI.UnitPoint): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * @paramLabel _
     */
    id<View, ID>(param1: ID): some;
    /**
     * @paramLabel of
     * @paramLabel perform
     */
    onChange<View, V>(of: V, perform: (param0: (V))=> void): some;
    /**
     * @paramLabel _
     */
    progressViewStyle<View, S>(param1: S): some;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel _
     */
    accessibilitySortPriority<View>(param1: Swift.Double): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds a default large content view to be shown by
 
the large content viewer.
     * @paramLabel _
     */
    accessibilityShowsLargeContentViewer<View, V>(param1: (param0: void)=> V): some;
    /**
     * Adds a default large content view to be shown by
 
the large content viewer.
     */
    accessibilityShowsLargeContentViewer<View>(): some;
    /**
     * Presents a system interface for allowing the user to move an existing
 
file to a new location.
     * @paramLabel isPresented
     * @paramLabel file
     * @paramLabel onCompletion
     */
    fileMover<View>(isPresented: SwiftUI.Binding<Swift.Bool>, file: Foundation.URL, onCompletion: (param0: (Swift.Result<Foundation.URL, Error>))=> void): some;
    /**
     * Presents a system interface for allowing the user to move an existing
 
file to a new location.
     * @paramLabel isPresented
     * @paramLabel files
     * @paramLabel onCompletion
     */
    fileMover<View, C>(isPresented: SwiftUI.Binding<Swift.Bool>, files: C, onCompletion: (param0: (Swift.Result<Error>))=> void): some;
    /**
     * Adds an asynchronous task to perform before this view appears.
     * @paramLabel priority
     * @paramLabel _
     */
    task<View>(priority: _Concurrency.TaskPriority, param2: (param0: void)=> void): some;
    /**
     * Adds an asynchronous task to perform before this view appears.
     * @paramLabel id
     * @paramLabel priority
     * @paramLabel _
     */
    task<View, T>(id: T, priority: _Concurrency.TaskPriority, param3: (param0: void)=> void): some;
    /**
     * @paramLabel _
     */
    gaugeStyle<View, S>(param1: S): some;
    /**
     * Sets the tint effect associated with specific content in a list.
     * @paramLabel _
     */
    listItemTint<View>(param1: SwiftUI.ListItemTint): some;
    /**
     * Sets the tint effect associated with specific content in a list.
     * @paramLabel _
     */
    listItemTint<View>(param1: SwiftUI.Color): some;
    /**
     * Adds the given traits to the view.
     * @paramLabel _
     */
    accessibilityAddTraits<View>(param1: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Removes the given traits from this view.
     * @paramLabel _
     */
    accessibilityRemoveTraits<View>(param1: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel addTraits
     */
    accessibility<View>(addTraits: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel removeTraits
     */
    accessibility<View>(removeTraits: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Conditionally prevents interactive dismissal of a popover or a sheet.
     * @paramLabel _
     */
    interactiveDismissDisabled<View>(param1: Swift.Bool): some;
    /**
     * @paramLabel id
     * @paramLabel in
     */
    accessibilityLinkedGroup<View, ID>(id: ID, _in: SwiftUI.Namespace.ID): some;
    /**
     * @paramLabel role
     * @paramLabel id
     * @paramLabel in
     */
    accessibilityLabeledPair<View, ID>(role: SwiftUI.AccessibilityLabeledPairRole, id: ID, _in: SwiftUI.Namespace.ID): some;
    /**
     * @paramLabel representation
     */
    accessibilityRepresentation<View, V>(representation: (param0: void)=> V): some;
    /**
     * @paramLabel children
     */
    accessibilityChildren<View, V>(children: (param0: void)=> V): some;
    /**
     * @paramLabel _
     */
    disclosureGroupStyle<View, S>(param1: S): some;
    /**
     * Rotates this view’s rendered output in three dimensions around the given
 
axis of rotation.
     * @paramLabel _
     * @paramLabel axis
     * @paramLabel anchor
     * @paramLabel anchorZ
     * @paramLabel perspective
     */
    rotation3DEffect<View>(param1: SwiftUI.Angle, axis: [CoreGraphics.CGFloat, CoreGraphics.CGFloat, CoreGraphics.CGFloat], anchor: SwiftUI.UnitPoint, anchorZ: CoreGraphics.CGFloat, perspective: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     * @paramLabel transform
     */
    transformEnvironment<View, V>(param1: Swift.WritableKeyPath<SwiftUI.EnvironmentValues, V>, transform: (param0: (V))=> void): some;
    /**
     * Adds an accessibility scroll action to the view. Actions allow
 
assistive technologies, such as the VoiceOver, to interact with the
 
view by invoking the action.
     * @paramLabel _
     */
    accessibilityScrollAction<View>(param1: (param0: (SwiftUI.Edge))=> void): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets this view’s color scheme.
     * @paramLabel _
     */
    colorScheme<View>(param1: SwiftUI.ColorScheme): some;
    /**
     * @paramLabel name
     */
    coordinateSpace<View, T>(name: T): some;
    /**
     * @paramLabel _
     * @paramLabel eoFill
     */
    contentShape<View, S>(param1: S, eoFill: Swift.Bool): some;
    /**
     * @paramLabel key
     * @paramLabel value
     */
    preference<View, K>(key: K, value: K.Value): some;
    /**
     * Applies the given transaction mutation function to all animations used
 
within the view.
     * @paramLabel _
     */
    transaction<View>(param1: (param0: (SwiftUI.Transaction))=> void): some;
    /**
     * Applies the given animation to all animatable values within this view.
     * @paramLabel _
     */
    animation<View>(param1: SwiftUI.Animation): some;
    /**
     * Creates a new accessibility element, or modifies the
 
 of the existing accessibility element.
     * @paramLabel children
     */
    accessibilityElement<View>(children: SwiftUI.AccessibilityChildBehavior): some;
    /**
     * Advertises a user activity type.
     * @paramLabel _
     * @paramLabel isActive
     * @paramLabel _
     */
    userActivity<View>(param1: Swift.String, isActive: Swift.Bool, param3: (param0: (Foundation.NSUserActivity))=> void): some;
    /**
     * Advertises a user activity type.
     * @paramLabel _
     * @paramLabel element
     * @paramLabel _
     */
    userActivity<View, P>(param1: Swift.String, element: P, param3: (param0: [P, Foundation.NSUserActivity])=> void): some;
    /**
     * Registers a handler to invoke when the view receives the specified
 
activity type for the scene or window the view is in.
     * @paramLabel _
     * @paramLabel perform
     */
    onContinueUserActivity<View>(param1: Swift.String, perform: (param0: (Foundation.NSUserActivity))=> void): some;
    /**
     * Registers a handler to invoke when the view receives a url for the
 
scene or window the view is in.
     * @paramLabel perform
     */
    onOpenURL<View>(perform: (param0: (Foundation.URL))=> void): some;
    /**
     * Specifies a modifier indicating the Scene this View
 
is in can handle matching incoming External Events.
     * @paramLabel preferring
     * @paramLabel allowing
     */
    handlesExternalEvents<View>(preferring: Swift.Set<Swift.String>, allowing: Swift.Set<Swift.String>): some;
    /**
     * @paramLabel isPresented
     * @paramLabel document
     * @paramLabel contentType
     * @paramLabel defaultFilename
     * @paramLabel onCompletion
     */
    fileExporter<View, D>(isPresented: SwiftUI.Binding<Swift.Bool>, document: D, contentType: UniformTypeIdentifiers.UTType, defaultFilename: Swift.String, onCompletion: (param0: (Swift.Result<Foundation.URL, Error>))=> void): some;
    /**
     * @paramLabel isPresented
     * @paramLabel documents
     * @paramLabel contentType
     * @paramLabel onCompletion
     */
    fileExporter<View, C, C.Element>(isPresented: SwiftUI.Binding<Swift.Bool>, documents: C, contentType: UniformTypeIdentifiers.UTType, onCompletion: (param0: (Swift.Result<Error>))=> void): some;
    /**
     * @paramLabel isPresented
     * @paramLabel document
     * @paramLabel contentType
     * @paramLabel defaultFilename
     * @paramLabel onCompletion
     */
    fileExporter<View, D>(isPresented: SwiftUI.Binding<Swift.Bool>, document: D, contentType: UniformTypeIdentifiers.UTType, defaultFilename: Swift.String, onCompletion: (param0: (Swift.Result<Foundation.URL, Error>))=> void): some;
    /**
     * @paramLabel isPresented
     * @paramLabel documents
     * @paramLabel contentType
     * @paramLabel onCompletion
     */
    fileExporter<View, C, C.Element>(isPresented: SwiftUI.Binding<Swift.Bool>, documents: C, contentType: UniformTypeIdentifiers.UTType, onCompletion: (param0: (Swift.Result<Error>))=> void): some;
    /**
     * @paramLabel _
     */
    textFieldStyle<View, S>(param1: S): some;
    /**
     * @paramLabel alignment
     * @paramLabel _
     */
    mask<View, Mask>(alignment: SwiftUI.Alignment, param2: (param0: void)=> Mask): some;
    /**
     * @paramLabel _
     */
    mask<View, Mask>(param1: Mask): some;
    /**
     * Configures the view’s title for purposes of navigation, using a string
 
binding.
     * @paramLabel _
     */
    navigationTitle<View>(param1: SwiftUI.Text): some;
    /**
     * Configures the view’s title for purposes of navigation, using a string
 
binding.
     * @paramLabel _
     */
    navigationTitle<View>(param1: SwiftUI.LocalizedStringKey): some;
    /**
     * Configures the view’s title for purposes of navigation, using a string
 
binding.
     * @paramLabel _
     */
    navigationTitle<View, S>(param1: S): some;
    /**
     * Configures the view’s title for purposes of navigation, using a string
 
binding.
     * @paramLabel _
     */
    navigationTitle<View>(param1: SwiftUI.Binding<Swift.String>): some;
    /**
     * Configures the title display mode for this view.
     * @paramLabel _
     */
    navigationBarTitleDisplayMode<View>(param1: SwiftUI.NavigationBarItem.TitleDisplayMode): some;
    /**
     * Generates a badge for the view from an integer value.
     * @paramLabel _
     */
    badge<View>(param1: Swift.Int): some;
    /**
     * Generates a badge for the view from an integer value.
     * @paramLabel _
     */
    badge<View>(param1: SwiftUI.Text): some;
    /**
     * Generates a badge for the view from an integer value.
     * @paramLabel _
     */
    badge<View>(param1: SwiftUI.LocalizedStringKey): some;
    /**
     * Generates a badge for the view from an integer value.
     * @paramLabel _
     */
    badge<View, S>(param1: S): some;
    /**
     * @paramLabel _
     */
    foregroundStyle<View, S>(param1: S): some;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    foregroundStyle<View, S1, S2>(param1: S1, param2: S2): some;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    foregroundStyle<View, S1, S2, S3>(param1: S1, param2: S2, param3: S3): some;
    /**
     * Adds an accessibility adjustable action to the view. Actions allow
 
assistive technologies, such as the VoiceOver, to interact with the
 
view by invoking the action.
     * @paramLabel _
     */
    accessibilityAdjustableAction<View>(param1: (param0: (SwiftUI.AccessibilityAdjustmentDirection))=> void): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * The default store used by 
 contained within the view.
     * @paramLabel _
     */
    defaultAppStorage<View>(param1: Foundation.UserDefaults): some;
    /**
     * Sets the preferred order of items for menus presented from this view.
     * @paramLabel _
     */
    menuOrder<View>(param1: SwiftUI.MenuOrder): some;
    /**
     * Sets the tint color within this view.
     * @paramLabel _
     */
    tint<View, S>(param1: S): some;
    /**
     * Sets the tint color within this view.
     * @paramLabel _
     */
    tint<View>(param1: SwiftUI.Color): some;
    /**
     * Defines the destination for a drag and drop operation with the same size
 
and position as this view, handling dropped content and the drop
 
location with the given closure.
     * @paramLabel of
     * @paramLabel isTargeted
     * @paramLabel perform
     */
    onDrop<View>(of: UniformTypeIdentifiers.UTType[], isTargeted: SwiftUI.Binding<Swift.Bool>, perform: (param0: (Foundation.NSItemProvider[]))=> Swift.Bool): some;
    /**
     * Defines the destination for a drag and drop operation with the same size
 
and position as this view, handling dropped content and the drop
 
location with the given closure.
     * @paramLabel of
     * @paramLabel isTargeted
     * @paramLabel perform
     */
    onDrop<View>(of: UniformTypeIdentifiers.UTType[], isTargeted: SwiftUI.Binding<Swift.Bool>, perform: (param0: [Foundation.NSItemProvider[], CoreFoundation.CGPoint])=> Swift.Bool): some;
    /**
     * Defines the destination for a drag and drop operation with the same size
 
and position as this view, handling dropped content and the drop
 
location with the given closure.
     * @paramLabel of
     * @paramLabel delegate
     */
    onDrop<View>(of: UniformTypeIdentifiers.UTType[], delegate: SwiftUI.DropDelegate): some;
    /**
     * @paramLabel for
     * @paramLabel action
     * @paramLabel isTargeted
     */
    dropDestination<View, T>(_for: T, action: (param0: [T[], CoreFoundation.CGPoint])=> Swift.Bool, isTargeted: (param0: (Swift.Bool))=> void): some;
    /**
     * Defines the destination for a drag and drop operation with the same size
 
and position as this view, handling dropped content and the drop
 
location with the given closure.
     * @paramLabel of
     * @paramLabel isTargeted
     * @paramLabel perform
     */
    onDrop<View>(of: Swift.String[], isTargeted: SwiftUI.Binding<Swift.Bool>, perform: (param0: (Foundation.NSItemProvider[]))=> Swift.Bool): some;
    /**
     * Defines the destination for a drag and drop operation with the same size
 
and position as this view, handling dropped content and the drop
 
location with the given closure.
     * @paramLabel of
     * @paramLabel isTargeted
     * @paramLabel perform
     */
    onDrop<View>(of: Swift.String[], isTargeted: SwiftUI.Binding<Swift.Bool>, perform: (param0: [Foundation.NSItemProvider[], CoreFoundation.CGPoint])=> Swift.Bool): some;
    /**
     * Defines the destination for a drag and drop operation with the same size
 
and position as this view, handling dropped content and the drop
 
location with the given closure.
     * @paramLabel of
     * @paramLabel delegate
     */
    onDrop<View>(of: Swift.String[], delegate: SwiftUI.DropDelegate): some;
    /**
     * Sets an accessibility text content type.
     * @paramLabel _
     */
    accessibilityTextContentType<View>(param1: SwiftUI.AccessibilityTextContentType): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the accessibility level of this heading.
     * @paramLabel _
     */
    accessibilityHeading<View>(param1: SwiftUI.AccessibilityHeadingLevel): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Applies a projection transformation to this view’s rendered output.
     * @paramLabel _
     */
    projectionEffect<View>(param1: SwiftUI.ProjectionTransform): some;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel _
     */
    accessibilityValue<View>(param1: SwiftUI.Text): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel _
     */
    accessibilityValue<View>(param1: SwiftUI.LocalizedStringKey): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel _
     */
    accessibilityValue<View, S>(param1: S): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel value
     */
    accessibility<View>(value: SwiftUI.Text): SwiftUI.ModifiedContent<View, SwiftUI.AccessibilityAttachmentModifier>;
    /**
     * Adds help text to a view using a text view that you provide.
     * @paramLabel _
     */
    help<View>(param1: SwiftUI.LocalizedStringKey): some;
    /**
     * Adds help text to a view using a text view that you provide.
     * @paramLabel _
     */
    help<View>(param1: SwiftUI.Text): some;
    /**
     * Adds help text to a view using a text view that you provide.
     * @paramLabel _
     */
    help<View, S>(param1: S): some;
    /**
     * Sets the border shape for buttons in this view.
     * @paramLabel _
     */
    buttonBorderShape<View>(param1: SwiftUI.ButtonBorderShape): some;
    /**
     * @paramLabel id
     * @paramLabel in
     */
    accessibilityRotorEntry<View, ID>(id: ID, _in: SwiftUI.Namespace.ID): some;
    /**
     * Configures the semantic role for the content populating the toolbar.
     * @paramLabel _
     */
    toolbarRole<View>(param1: SwiftUI.ToolbarRole): some;
    /**
     * Sets the visibility of the status bar.
     * @paramLabel _
     */
    statusBarHidden<View>(param1: Swift.Bool): some;
    /**
     * Sets the visibility of the status bar.
     * @paramLabel hidden
     */
    statusBar<View>(hidden: Swift.Bool): some;
    /**
     * @paramLabel _
     */
    environmentObject<View, T>(param1: T): some;
    /**
     * Presents an alert to the user.
     * @paramLabel item
     * @paramLabel content
     */
    alert<View, Item>(item: SwiftUI.Binding, content: (param0: (Item))=> SwiftUI.Alert): some;
    /**
     * Presents an alert to the user.
     * @paramLabel isPresented
     * @paramLabel content
     */
    alert<View>(isPresented: SwiftUI.Binding<Swift.Bool>, content: (param0: void)=> SwiftUI.Alert): some;
}