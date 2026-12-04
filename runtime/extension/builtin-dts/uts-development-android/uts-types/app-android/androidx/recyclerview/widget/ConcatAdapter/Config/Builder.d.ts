import Config from '../../../../../androidx/recyclerview/widget/ConcatAdapter/Config';
import Class from '../../../../../java/lang/Class';
import { StableIdMode } from '../../../../../androidx/recyclerview/widget/ConcatAdapter/Config/StableIdMode';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setStableIdMode(param0: StableIdMode): Builder;
    public build(): Config;
    public setIsolateViewTypes(param0: boolean): Builder;
}
