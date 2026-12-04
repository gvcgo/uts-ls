import List from '../../../java/util/List';
import Map from '../../../java/util/Map';
import Collection from '../../../java/util/Collection';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import SpecialEffectsController from '../../../androidx/fragment/app/SpecialEffectsController';
import Operation from '../../../androidx/fragment/app/SpecialEffectsController/Operation';
import ViewGroup from '../../../android/view/ViewGroup';
import ArrayMap from '../../../androidx/collection/ArrayMap';
import ArrayList from '../../../java/util/ArrayList';
export default class DefaultSpecialEffectsController extends SpecialEffectsController {
    public static class: Class<DefaultSpecialEffectsController>;
    public constructor(param0: ViewGroup);
    public applyContainerChanges(param0: Operation): void;
    public executeOperations(param0: List<any>, param1: boolean): void;
    public findNamedViews(param0: Map<any, any>, param1: View): void;
    public retainMatchingViews(param0: ArrayMap<any, any>, param1: Collection<any>): void;
    public captureTransitioningViews(param0: ArrayList<any>, param1: View): void;
}
