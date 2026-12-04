import Builder from '../../../../androidx/recyclerview/widget/ConcatAdapter/Config/Builder';
import Class from '../../../../java/lang/Class';
import { StableIdMode } from '../../../../androidx/recyclerview/widget/ConcatAdapter/Config/StableIdMode';
export default class Config {
    public static class: Class<Config>;
    public isolateViewTypes: boolean;
    public stableIdMode: StableIdMode;
    public static DEFAULT: Config;
    static StableIdMode: typeof StableIdMode;
    static Builder: typeof Builder;
    public constructor(param0: boolean, param1: StableIdMode);
}
