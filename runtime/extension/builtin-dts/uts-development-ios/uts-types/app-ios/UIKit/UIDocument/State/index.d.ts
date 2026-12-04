import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIDocument{
    /**
     * Constants that specify the document state.
     */
    export class State{
        /**
         * Creates a document state structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The document is open, editing is enabled, and there are no conflicts or errors associated with it.
         */
        static normal: UIKit.UIDocument.State
        /**
         * There was an error in reading the document.
         */
        static closed: UIKit.UIDocument.State
        /**
         * Conflicts exist for the document file located at the file URL.
         */
        static inConflict: UIKit.UIDocument.State
        /**
         * There was an error in saving or reverting the document.
         */
        static savingError: UIKit.UIDocument.State
        /**
         * The document is busy and it isn’t currently safe for user edits.
         */
        static editingDisabled: UIKit.UIDocument.State
        /**
         * The document is being downloaded or uploaded and progress information is available.
         */
        static progressAvailable: UIKit.UIDocument.State
    }
}