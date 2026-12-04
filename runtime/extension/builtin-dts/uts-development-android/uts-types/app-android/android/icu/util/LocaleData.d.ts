import VersionInfo from '../../../android/icu/util/VersionInfo';
import MeasurementSystem from '../../../android/icu/util/LocaleData/MeasurementSystem';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
import PaperSize from '../../../android/icu/util/LocaleData/PaperSize';
export default class LocaleData {
    public static class: Class<LocaleData>;
    public static QUOTATION_END: number;
    public static QUOTATION_START: number;
    public static ALT_QUOTATION_START: number;
    public static ALT_QUOTATION_END: number;
    static MeasurementSystem: typeof MeasurementSystem;
    static PaperSize: typeof PaperSize;
    public setNoSubstitute(param0: boolean): void;
    public getDelimiter(param0: number): string;
    public getNoSubstitute(): boolean;
    public static getCLDRVersion(): VersionInfo;
    public static getMeasurementSystem(param0: ULocale): MeasurementSystem;
    public static getInstance(): LocaleData;
    public static getPaperSize(param0: ULocale): PaperSize;
    public static getInstance(param0: ULocale): LocaleData;
}
