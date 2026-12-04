import { NameType } from '../../../android/icu/text/TimeZoneNames/NameType';
import Locale from '../../../java/util/Locale';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
import Serializable from '../../../java/io/Serializable';
export default class TimeZoneNames implements Serializable {
    public static class: Class<TimeZoneNames>;
    static NameType: typeof NameType;
    public constructor();
    public getReferenceZoneID(param0: string, param1: string): string;
    public getAvailableMetaZoneIDs(param0: string): Set<any>;
    public getMetaZoneID(param0: string, param1: number): string;
    public getTimeZoneDisplayName(param0: string, param1: NameType): string;
    public getMetaZoneDisplayName(param0: string, param1: NameType): string;
    public getDisplayName(param0: string, param1: NameType, param2: number): string;
    public getAvailableMetaZoneIDs(): Set<any>;
    public getExemplarLocationName(param0: string): string;
    public static getTZDBInstance(param0: ULocale): TimeZoneNames;
    public static getInstance(param0: ULocale): TimeZoneNames;
    public static getInstance(param0: Locale): TimeZoneNames;
}
