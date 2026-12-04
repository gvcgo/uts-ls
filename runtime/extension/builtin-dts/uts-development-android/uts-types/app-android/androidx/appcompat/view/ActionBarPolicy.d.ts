import Context from '../../../android/content/Context';
import Class from '../../../java/lang/Class';
export default class ActionBarPolicy {
    public static class: Class<ActionBarPolicy>;
    public getStackedTabMaxWidth(): number;
    public getMaxActionButtons(): number;
    public showsOverflowMenuButton(): boolean;
    public hasEmbeddedTabs(): boolean;
    public getEmbeddedMenuWidthLimit(): number;
    public enableHomeButtonByDefault(): boolean;
    public getTabContainerHeight(): number;
    public static get(param0: Context): ActionBarPolicy;
}
