import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSCalendar{
    /**
     * The supported calendar types.
     */
    export class Identifier{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Identifier for the Gregorian calendar.
         */
        static gregorian: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Buddhist calendar.
         */
        static buddhist: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Chinese calendar.
         */
        static chinese: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Coptic calendar.
         */
        static coptic: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Ethiopic (Amete Mihret) calendar.
         */
        static ethiopicAmeteMihret: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Ethiopic (Amete Alem) calendar.
         */
        static ethiopicAmeteAlem: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Hebrew calendar.
         */
        static hebrew: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the ISO8601 calendar.
         */
        static ISO8601: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Indian calendar.
         */
        static indian: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Islamic calendar.
         */
        static islamic: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Islamic civil calendar.
         */
        static islamicCivil: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Japanese calendar.
         */
        static japanese: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Persian calendar.
         */
        static persian: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Republic of China calendar.
         */
        static republicOfChina: Foundation.NSCalendar.Identifier
        /**
         * Identifier for a tabular Islamic calendar.
         */
        static islamicTabular: Foundation.NSCalendar.Identifier
        /**
         * Identifier for the Islamic Umm al-Qura calendar.
         */
        static islamicUmmAlQura: Foundation.NSCalendar.Identifier
    }
}