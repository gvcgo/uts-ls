import Class from '../../../java/lang/Class';
import Preferences from '../../../java/util/prefs/Preferences';
import EventObject from '../../../java/util/EventObject';
export default class NodeChangeEvent extends EventObject {
    public static class: Class<NodeChangeEvent>;
    public constructor(param0: Preferences, param1: Preferences);
    public getChild(): Preferences;
    public getParent(): Preferences;
}
