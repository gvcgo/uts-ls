import EdgeEffect from '../../../../android/widget/EdgeEffect';
import Class from '../../../../java/lang/Class';
import RecyclerView from '../../../../androidx/recyclerview/widget/RecyclerView';
import EdgeDirection from '../../../../androidx/recyclerview/widget/RecyclerView/EdgeEffectFactory/EdgeDirection';
export default class EdgeEffectFactory {
    public static class: Class<EdgeEffectFactory>;
    public static DIRECTION_RIGHT: number;
    public static DIRECTION_BOTTOM: number;
    public static DIRECTION_TOP: number;
    public static DIRECTION_LEFT: number;
    static EdgeDirection: typeof EdgeDirection;
    public constructor();
    protected createEdgeEffect(param0: RecyclerView, param1: number): EdgeEffect;
}
