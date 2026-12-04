import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A general-purpose recorder of operations that enables undo and redo. 
 */
export class UndoManager extends ObjectiveC.NSObject{
    /**
     * Marks the beginning of an undo group.
     */
    beginUndoGrouping(): void;
    /**
     * Marks the end of an undo group.
     */
    endUndoGrouping(): void;
    /**
     * The number of nested undo groups (or redo groups, if Redo was invoked last) in the current event loop.
     */
    groupingLevel: Swift.Int
    /**
     * Disables the recording of undo operations, whether by 
 or by invocation-based undo.
     */
    disableUndoRegistration(): void;
    /**
     * Enables the recording of undo operations.
     */
    enableUndoRegistration(): void;
    /**
     * A Boolean value that indicates whether the recording of undo operations is enabled.
     */
    isUndoRegistrationEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver automatically creates undo groups around each pass of the run loop.
     */
    groupsByEvent: Swift.Bool
    /**
     * The maximum number of top-level undo groups the receiver holds.
     */
    levelsOfUndo: Swift.Int
    /**
     * The modes governing the types of input handled during a cycle of the run loop.
     */
    runLoopModes: Foundation.RunLoop.Mode[]
    /**
     * Closes the top-level undo group if necessary and invokes 
.
     */
    undo(): void;
    /**
     * Performs the operations in the last group on the redo stack, if there are any, recording them on the undo stack as a single group.
     */
    redo(): void;
    /**
     * Performs the undo operations in the last undo group (whether top-level or nested), recording the operations on the redo stack as a single group.
     */
    undoNestedGroup(): void;
    /**
     * A Boolean value that indicates whether the receiver has any actions to undo.
     */
    canUndo: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver has any actions to redo.
     */
    canRedo: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether the receiver is in the process of performing its 
 or 
 method.
     */
    isUndoing: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether the receiver is in the process of performing its 
 method.
     */
    isRedoing: Swift.Bool
    /**
     * Clears the undo and redo stacks of all operations involving the specified target as the recipient of the undo message.
     */
    removeAllActions(): void;
    /**
     * Clears the undo and redo stacks of all operations involving the specified target as the recipient of the undo message.
     * @paramLabel withTarget
     */
    removeAllActions(withTarget: any): void;
    /**
     * Registers the selector of the specified target to implement a single undo operation that the target receives.
     * @paramLabel withTarget
     * @paramLabel selector
     * @paramLabel object
     */
    registerUndo(withTarget: any, selector: ObjectiveC.Selector, object: any): void;
    /**
     * Prepares the undo manager for invocation-based undo with the given target as the subject of the next undo operation.
     * @paramLabel withInvocationTarget
     */
    prepare(withInvocationTarget: any): any;
    /**
     * Sets whether the next undo or redo action is discardable.
     * @paramLabel _
     */
    setActionIsDiscardable(param1: Swift.Bool): void;
    /**
     * Boolean value that indicates whether the next undo action is discardable.
     */
    undoActionIsDiscardable: Swift.Bool
    /**
     * Boolean value that indicates whether the next redo action is discardable.
     */
    redoActionIsDiscardable: Swift.Bool
    /**
     * The name identifying the undo action.
     */
    undoActionName: Swift.String
    /**
     * The name identifying the redo action.
     */
    redoActionName: Swift.String
    /**
     * Sets the name of the action associated with the Undo or Redo command.
     * @paramLabel _
     */
    setActionName(param1: Swift.String): void;
    /**
     * The complete title of the Undo menu command, for example, “Undo Paste.”
     */
    undoMenuItemTitle: Swift.String
    /**
     * The complete title of the Redo menu command, for example, “Redo Paste.”
     */
    redoMenuItemTitle: Swift.String
    /**
     * Returns the complete, localized title of the Undo menu command for the action identified by the given name.
     * @paramLabel forUndoActionName
     */
    undoMenuTitle(forUndoActionName: Swift.String): Swift.String;
    /**
     * Returns the complete, localized title of the Redo menu command for the action identified by the given name.
     * @paramLabel forUndoActionName
     */
    redoMenuTitle(forUndoActionName: Swift.String): Swift.String;
    constructor();
    /**
     * Registers the selector of the specified target to implement a single undo operation that the target receives.
     * @paramLabel withTarget
     * @paramLabel handler
     */
    registerUndo<TargetType>(withTarget: TargetType, handler: (param0: (TargetType))=> void): void;
}