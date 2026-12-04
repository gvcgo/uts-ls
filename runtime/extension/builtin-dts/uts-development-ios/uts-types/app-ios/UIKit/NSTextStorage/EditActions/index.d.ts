import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSTextStorage{
    export class EditActions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static editedAttributes: UIKit.NSTextStorage.EditActions
        static editedCharacters: UIKit.NSTextStorage.EditActions
    }
}