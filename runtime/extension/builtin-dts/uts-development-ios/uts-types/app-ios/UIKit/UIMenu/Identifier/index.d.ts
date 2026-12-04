import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIMenu{
    /**
     * Constants for identifying an app’s standard menus.
     */
    export class Identifier{
        /**
         * Creates a menu identifier with the specified raw value.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates a menu identifier with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The standard app menu.
         */
        static application: UIKit.UIMenu.Identifier
        /**
         * The standard File menu.
         */
        static file: UIKit.UIMenu.Identifier
        /**
         * The standard Edit menu.
         */
        static edit: UIKit.UIMenu.Identifier
        /**
         * The standard View menu.
         */
        static view: UIKit.UIMenu.Identifier
        /**
         * The standard Window menu.
         */
        static window: UIKit.UIMenu.Identifier
        /**
         * The standard Help menu.
         */
        static help: UIKit.UIMenu.Identifier
        /**
         * The About menu.
         */
        static about: UIKit.UIMenu.Identifier
        /**
         * The Preferences menu.
         */
        static preferences: UIKit.UIMenu.Identifier
        /**
         * The Services menu.
         */
        static services: UIKit.UIMenu.Identifier
        /**
         * The Hide menu.
         */
        static hide: UIKit.UIMenu.Identifier
        /**
         * The Quit menu.
         */
        static quit: UIKit.UIMenu.Identifier
        /**
         * The New Scene menu.
         */
        static newScene: UIKit.UIMenu.Identifier
        /**
         * The Open Recent menu.
         */
        static openRecent: UIKit.UIMenu.Identifier
        /**
         * The Close menu.
         */
        static close: UIKit.UIMenu.Identifier
        /**
         * The Print menu.
         */
        static print: UIKit.UIMenu.Identifier
        /**
         * The Document menu.
         */
        static document: UIKit.UIMenu.Identifier
        /**
         * The Undo/Redo menu.
         */
        static undoRedo: UIKit.UIMenu.Identifier
        /**
         * The standard Edit menu.
         */
        static standardEdit: UIKit.UIMenu.Identifier
        /**
         * The Find menu.
         */
        static find: UIKit.UIMenu.Identifier
        /**
         * The Replace menu.
         */
        static replace: UIKit.UIMenu.Identifier
        /**
         * The Share menu.
         */
        static share: UIKit.UIMenu.Identifier
        /**
         * The Text Style menu.
         */
        static textStyle: UIKit.UIMenu.Identifier
        /**
         * The Spelling menu.
         */
        static spelling: UIKit.UIMenu.Identifier
        /**
         * The Spelling Panel menu.
         */
        static spellingPanel: UIKit.UIMenu.Identifier
        /**
         * The Spelling Options menu.
         */
        static spellingOptions: UIKit.UIMenu.Identifier
        /**
         * The Substitutions menu.
         */
        static substitutions: UIKit.UIMenu.Identifier
        /**
         * The Substitutions Panel menu.
         */
        static substitutionsPanel: UIKit.UIMenu.Identifier
        /**
         * The Substitutions Options menu.
         */
        static substitutionOptions: UIKit.UIMenu.Identifier
        /**
         * The Transformations menu.
         */
        static transformations: UIKit.UIMenu.Identifier
        /**
         * The Speech menu.
         */
        static speech: UIKit.UIMenu.Identifier
        /**
         * The Lookup menu.
         */
        static lookup: UIKit.UIMenu.Identifier
        /**
         * The Learn menu.
         */
        static learn: UIKit.UIMenu.Identifier
        /**
         * The Format menu.
         */
        static format: UIKit.UIMenu.Identifier
        /**
         * The Font menu.
         */
        static font: UIKit.UIMenu.Identifier
        /**
         * The Text Size menu.
         */
        static textSize: UIKit.UIMenu.Identifier
        /**
         * The Text Color menu.
         */
        static textColor: UIKit.UIMenu.Identifier
        /**
         * The Text Style Pasteboard menu.
         */
        static textStylePasteboard: UIKit.UIMenu.Identifier
        /**
         * The Text menu.
         */
        static text: UIKit.UIMenu.Identifier
        /**
         * The Writing Direction menu.
         */
        static writingDirection: UIKit.UIMenu.Identifier
        /**
         * The Alignment menu.
         */
        static alignment: UIKit.UIMenu.Identifier
        /**
         * The Toolbar menu group.
         */
        static toolbar: UIKit.UIMenu.Identifier
        /**
         * The Sidebar menu group.
         */
        static sidebar: UIKit.UIMenu.Identifier
        /**
         * The Fullscreen menu.
         */
        static fullscreen: UIKit.UIMenu.Identifier
        /**
         * The Minimize and Zoom menu.
         */
        static minimizeAndZoom: UIKit.UIMenu.Identifier
        /**
         * The Bring All to Front menu.
         */
        static bringAllToFront: UIKit.UIMenu.Identifier
        /**
         * The root menu.
         */
        static root: UIKit.UIMenu.Identifier
    }
}