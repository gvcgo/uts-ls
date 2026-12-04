import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSTextList{
    export class MarkerFormat{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        static box: UIKit.NSTextList.MarkerFormat
        static check: UIKit.NSTextList.MarkerFormat
        static circle: UIKit.NSTextList.MarkerFormat
        static diamond: UIKit.NSTextList.MarkerFormat
        static disc: UIKit.NSTextList.MarkerFormat
        static hyphen: UIKit.NSTextList.MarkerFormat
        static square: UIKit.NSTextList.MarkerFormat
        static lowercaseHexadecimal: UIKit.NSTextList.MarkerFormat
        static uppercaseHexadecimal: UIKit.NSTextList.MarkerFormat
        static octal: UIKit.NSTextList.MarkerFormat
        static lowercaseAlpha: UIKit.NSTextList.MarkerFormat
        static uppercaseAlpha: UIKit.NSTextList.MarkerFormat
        static lowercaseLatin: UIKit.NSTextList.MarkerFormat
        static uppercaseLatin: UIKit.NSTextList.MarkerFormat
        static lowercaseRoman: UIKit.NSTextList.MarkerFormat
        static uppercaseRoman: UIKit.NSTextList.MarkerFormat
        static decimal: UIKit.NSTextList.MarkerFormat
    }
}