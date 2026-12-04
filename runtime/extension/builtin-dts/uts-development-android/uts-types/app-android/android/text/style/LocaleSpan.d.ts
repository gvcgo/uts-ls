import TextPaint from '../../../android/text/TextPaint';
import Locale from '../../../java/util/Locale';
import MetricAffectingSpan from '../../../android/text/style/MetricAffectingSpan';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import LocaleList from '../../../android/os/LocaleList';
import ParcelableSpan from '../../../android/text/ParcelableSpan';
export default class LocaleSpan extends MetricAffectingSpan implements ParcelableSpan {
    public static class: Class<LocaleSpan>;
    public constructor(param0: Locale);
    public constructor(param0: LocaleList);
    public constructor(param0: Parcel);
    public updateDrawState(param0: TextPaint): void;
    public getSpanTypeId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLocales(): LocaleList;
    public updateMeasureState(param0: TextPaint): void;
    public describeContents(): number;
    public getLocale(): Locale;
}
