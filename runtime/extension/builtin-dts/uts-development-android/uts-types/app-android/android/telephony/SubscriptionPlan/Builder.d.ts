import Period from '../../../java/time/Period';
import CharSequence from '../../../java/lang/CharSequence';
import ZonedDateTime from '../../../java/time/ZonedDateTime';
import Class from '../../../java/lang/Class';
import SubscriptionPlan from '../../../android/telephony/SubscriptionPlan';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public resetNetworkTypes(): Builder;
    public build(): SubscriptionPlan;
    public setDataLimit(param0: number, param1: number): Builder;
    public setTitle(param0: CharSequence): Builder;
    public setSummary(param0: CharSequence): Builder;
    public setNetworkTypes(param0: number[]): Builder;
    public setDataUsage(param0: number, param1: number): Builder;
    public static createNonrecurring(param0: ZonedDateTime, param1: ZonedDateTime): Builder;
    public static createRecurring(param0: ZonedDateTime, param1: Period): Builder;
}
