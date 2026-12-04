import * as CoreFoundation from 'CoreFoundation';
import * as Accessibility from 'Accessibility';
import * as Content from 'Content';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A value with a modifier applied to it.
 */
export class ModifiedContent<Content, Modifier>{
    /**
     * The content that the modifier transforms into a new view or new
 
view modifier.
     */
    content: Content
    /**
     * The view modifier.
     */
    modifier: Modifier
    /**
     * A structure that the defines the content and modifier needed to produce
 
a new view or view modifier.
     * @paramLabel content
     * @paramLabel modifier
     */
    constructor<Content, Modifier>(content: Content, modifier: Modifier);
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel _
     * @paramLabel _
     */
    accessibilityAction<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.AccessibilityActionKind, param2: (param0: void)=> void): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel named
     * @paramLabel _
     */
    accessibilityAction<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(named: SwiftUI.Text, param2: (param0: void)=> void): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel named
     * @paramLabel _
     */
    accessibilityAction<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(named: SwiftUI.LocalizedStringKey, param2: (param0: void)=> void): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds an accessibility action to the view. Actions allow assistive technologies,
 
such as the VoiceOver, to interact with the view by invoking the action.
     * @paramLabel named
     * @paramLabel _
     */
    accessibilityAction<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier, S>(named: S, param2: (param0: void)=> void): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * The content and behavior of the view.
     */
    body: Swift.Never
    /**
     * The collection of underlying data.
     */
    data: Content.Data
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.AccessibilityCustomContentKey, param2: SwiftUI.Text, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.AccessibilityCustomContentKey, param2: SwiftUI.LocalizedStringKey, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier, V>(param1: SwiftUI.AccessibilityCustomContentKey, param2: V, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.Text, param2: SwiftUI.Text, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.LocalizedStringKey, param2: SwiftUI.Text, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.LocalizedStringKey, param2: SwiftUI.LocalizedStringKey, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Add additional accessibility information to the view.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel importance
     */
    accessibilityCustomContent<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier, V>(param1: SwiftUI.LocalizedStringKey, param2: V, importance: Accessibility.AXCustomContent.Importance): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Uses the string you specify to identify the view.
     * @paramLabel _
     */
    accessibilityIdentifier<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: Swift.String): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.Text): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.LocalizedStringKey): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a label to the view that describes its contents.
     * @paramLabel _
     */
    accessibilityLabel<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier, S>(param1: S): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Specifies whether to hide this view from system accessibility features.
     * @paramLabel _
     */
    accessibilityHidden<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: Swift.Bool): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * The content and behavior of the view.
     */
    body: Swift.Never
    /**
     * Explicitly set whether this Accessibility element responds to user
 
interaction and would thus be interacted with by technologies such as
 
Switch Control, Voice Control or Full Keyboard Access.
     * @paramLabel _
     */
    accessibilityRespondsToUserInteraction<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: Swift.Bool): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * The activation point for an element is the location
 
assistive technologies use to initiate gestures.
     * @paramLabel _
     */
    accessibilityActivationPoint<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: CoreFoundation.CGPoint): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * The activation point for an element is the location
 
assistive technologies use to initiate gestures.
     * @paramLabel _
     */
    accessibilityActivationPoint<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.UnitPoint): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Communicates to the user what happens after performing the view’s
 
action.
     * @paramLabel _
     */
    accessibilityHint<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.Text): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Sets alternate input labels with which users identify a view.
     * @paramLabel _
     */
    accessibilityInputLabels<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.Text[]): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Communicates to the user what happens after performing the view’s
 
action.
     * @paramLabel _
     */
    accessibilityHint<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.LocalizedStringKey): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Communicates to the user what happens after performing the view’s
 
action.
     * @paramLabel _
     */
    accessibilityHint<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier, S>(param1: S): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Sets alternate input labels with which users identify a view.
     * @paramLabel _
     */
    accessibilityInputLabels<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.LocalizedStringKey[]): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Sets alternate input labels with which users identify a view.
     * @paramLabel _
     */
    accessibilityInputLabels<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier, S>(param1: S[]): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel hidden
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(hidden: Swift.Bool): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel label
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(label: SwiftUI.Text): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel hint
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(hint: SwiftUI.Text): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel inputLabels
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(inputLabels: SwiftUI.Text[]): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel identifier
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(identifier: Swift.String): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel selectionIdentifier
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(selectionIdentifier: Swift.AnyHashable): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel sortPriority
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(sortPriority: Swift.Double): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel activationPoint
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(activationPoint: CoreFoundation.CGPoint): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel activationPoint
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(activationPoint: SwiftUI.UnitPoint): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Sets the sort priority order for this view’s accessibility element,
 
relative to other elements at the same level.
     * @paramLabel _
     */
    accessibilitySortPriority<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: Swift.Double): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds the given traits to the view.
     * @paramLabel _
     */
    accessibilityAddTraits<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Removes the given traits from this view.
     * @paramLabel _
     */
    accessibilityRemoveTraits<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel addTraits
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(addTraits: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel removeTraits
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(removeTraits: SwiftUI.AccessibilityTraits): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds an accessibility scroll action to the view. Actions allow
 
assistive technologies, such as the VoiceOver, to interact with the
 
view by invoking the action.
     * @paramLabel _
     */
    accessibilityScrollAction<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: (param0: (SwiftUI.Edge))=> void): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * The composition of content that comprise the table row content.
     */
    tableRowBody: Swift.Never
    /**
     * The collection of underlying data.
     */
    data: Content.Data
    /**
     * Adds an accessibility adjustable action to the view. Actions allow
 
assistive technologies, such as the VoiceOver, to interact with the
 
view by invoking the action.
     * @paramLabel _
     */
    accessibilityAdjustableAction<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: (param0: (SwiftUI.AccessibilityAdjustmentDirection))=> void): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Sets an accessibility text content type.
     * @paramLabel _
     */
    accessibilityTextContentType<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.AccessibilityTextContentType): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Sets the accessibility level of this heading.
     * @paramLabel _
     */
    accessibilityHeading<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.AccessibilityHeadingLevel): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel _
     */
    accessibilityValue<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.Text): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel _
     */
    accessibilityValue<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(param1: SwiftUI.LocalizedStringKey): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel _
     */
    accessibilityValue<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier, S>(param1: S): SwiftUI.ModifiedContent<Content, Modifier>;
    /**
     * Adds a textual description of the value that the view contains.
     * @paramLabel value
     */
    accessibility<Content, Modifier = SwiftUI.AccessibilityAttachmentModifier>(value: SwiftUI.Text): SwiftUI.ModifiedContent<Content, Modifier>;
}