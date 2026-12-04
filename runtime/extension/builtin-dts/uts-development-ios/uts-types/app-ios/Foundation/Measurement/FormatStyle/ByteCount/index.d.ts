import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Measurement{
    export namespace FormatStyle{
        export class ByteCount<UnitType = Foundation.UnitInformationStorage>{
            style: Foundation.ByteCountFormatStyle.Style
            allowedUnits: Foundation.ByteCountFormatStyle.Units
            spellsOutZero: Swift.Bool
            includesActualByteCount: Swift.Bool
            locale: Foundation.Locale
            attributed: Foundation.Measurement
            /**
             * @paramLabel style
             * @paramLabel allowedUnits
             * @paramLabel spellsOutZero
             * @paramLabel includesActualByteCount
             * @paramLabel locale
             */
            constructor<UnitType = Foundation.UnitInformationStorage>(style: Foundation.ByteCountFormatStyle.Style, allowedUnits: Foundation.ByteCountFormatStyle.Units, spellsOutZero: Swift.Bool, includesActualByteCount: Swift.Bool, locale: Foundation.Locale);
            /**
             * @paramLabel _
             */
            format<UnitType = Foundation.UnitInformationStorage>(param1: Foundation.Measurement<Foundation.UnitInformationStorage>): Swift.String;
            /**
             * @paramLabel _
             */
            locale<UnitType = Foundation.UnitInformationStorage>(param1: Foundation.Locale): Foundation.Measurement;
            /**
             * @paramLabel into
             */
            hash<UnitType = Foundation.UnitInformationStorage>(into: Swift.Hasher): void;
            /**
             * @paramLabel to
             */
            encode<UnitType = Foundation.UnitInformationStorage>(to: Swift.Encoder): void;
            hashValue: Swift.Int
            /**
             * @paramLabel from
             */
            constructor<UnitType = Foundation.UnitInformationStorage>(from: Swift.Decoder);
        }
    }
}