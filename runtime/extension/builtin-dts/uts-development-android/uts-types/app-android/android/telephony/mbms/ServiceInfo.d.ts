import List from '../../../java/util/List';
import CharSequence from '../../../java/lang/CharSequence';
import Date from '../../../java/util/Date';
import Locale from '../../../java/util/Locale';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class ServiceInfo {
    public static class: Class<ServiceInfo>;
    public constructor();
    public equals(param0: Object): boolean;
    public getServiceClassName(): string;
    public getSessionEndTime(): Date;
    public getLocales(): List<any>;
    public getServiceId(): string;
    public getSessionStartTime(): Date;
    public getNameForLocale(param0: Locale): CharSequence;
    public getNamedContentLocales(): Set<any>;
    public hashCode(): number;
}
