import FactoryResetProtectionPolicy from '../../../../android/app/admin/FactoryResetProtectionPolicy';
import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): FactoryResetProtectionPolicy;
    public setFactoryResetProtectionEnabled(param0: boolean): Builder;
    public setFactoryResetProtectionAccounts(param0: List<any>): Builder;
}
