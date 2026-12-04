import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as ClassKit from 'ClassKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An area of your app that represents an assignable task, like a quiz or a chapter.
 */
export class CLSContext extends ClassKit.CLSObject{
    /**
     * The identifier path that locates the context within the data store’s context hierarchy.
     */
    identifierPath: Swift.String[]
    /**
     * A string that uniquely identifies a context among its siblings.
     */
    identifier: Swift.String
    /**
     * A URL that leads to the content in your app associated with the current context.
     */
    universalLinkURL: Foundation.URL
    /**
     * The kind of content a context represents.
     */
    type: ClassKit.CLSContextType
    /**
     * An optional name that the system presents to the user if you choose the custom context type.
     */
    customTypeName: Swift.String
    /**
     * The name of the context as it appears to users.
     */
    title: Swift.String
    /**
     * The position of a context relative to its siblings.
     */
    displayOrder: Swift.Int
    /**
     * The area of study to which a context relates.
     */
    topic: ClassKit.CLSContextTopic
    /**
     * A Boolean that indicates whether teachers can assign the context as a task.
     */
    isAssignable: Swift.Bool
    /**
     * The range of ages, measured in years, for which you deem a context’s content suitable.
     */
    suggestedAge: Foundation._NSRange
    /**
     * A suggested time range to complete a task, measured in minutes.
     */
    suggestedCompletionTime: Foundation._NSRange
    /**
     * The kinds of progress reporting that the context can perform.
     */
    progressReportingCapabilities: Swift.Set<ClassKit.CLSProgressReportingCapability>
    /**
     * An optional, user-visible description of the context.
     */
    summary: Swift.String
    /**
     * An optional thumbnail image associated with the context.
     */
    thumbnail: CoreGraphics.CGImage
    /**
     * Initializes a new context.
     * @paramLabel type
     * @paramLabel identifier
     * @paramLabel title
     */
    constructor(type: ClassKit.CLSContextType, identifier: Swift.String, title: Swift.String);
    /**
     * A Boolean indicating whether the context is active.
     */
    isActive: Swift.Bool
    /**
     * Tells a context to become the active context.
     */
    becomeActive(): void;
    /**
     * Tells a context to stop being the active context.
     */
    resignActive(): void;
    /**
     * Updates the kind of content that a context represents.
     * @paramLabel _
     */
    setType(param1: ClassKit.CLSContextType): void;
    /**
     * Adds a progress reporting capability to the set of capabilities for the context.
     * @paramLabel _
     */
    addProgressReportingCapabilities(param1: Swift.Set<ClassKit.CLSProgressReportingCapability>): void;
    /**
     * Resets the set of capabilities for the context.
     */
    resetProgressReportingCapabilities(): void;
    /**
     * The direct ancestor of this context.
     */
    parent: ClassKit.CLSContext
    /**
     * Removes the context from its parent.
     */
    removeFromParent(): void;
    /**
     * Adds the specifed context as a child of the context receiving the method call.
     * @paramLabel _
     */
    addChildContext(param1: ClassKit.CLSContext): void;
    /**
     * Finds the context with the given identifier path relative to this context.
     * @paramLabel matchingIdentifierPath
     * @paramLabel completion
     */
    descendant(matchingIdentifierPath: Swift.String[], completion: (param0: [ClassKit.CLSContext, Error])=> void): void;
    /**
     * Finds the context with the given identifier path relative to this context.
     * @paramLabel matchingIdentifierPath
     */
    descendant(matchingIdentifierPath: Swift.String[]): ClassKit.CLSContext;
    /**
     * The child contexts that a user can navigate to from this context in the Schoolwork app.
     */
    navigationChildContexts: ClassKit.CLSContext[]
    /**
     * Adds a child context that users can navigate to from this context.
     * @paramLabel _
     */
    addNavigationChildContext(param1: ClassKit.CLSContext): void;
    /**
     * Removes the specified context as a presentable child of this context.
     * @paramLabel _
     */
    removeNavigationChildContext(param1: ClassKit.CLSContext): void;
    /**
     * The activity available for recording progress.
     */
    currentActivity: ClassKit.CLSActivity
    /**
     * Creates and returns a new activity instance for the context.
     */
    createNewActivity(): ClassKit.CLSActivity;
}