import SpecialEffectsController from '../../../androidx/fragment/app/SpecialEffectsController';
import Class from '../../../java/lang/Class';
import ViewGroup from '../../../android/view/ViewGroup';
export default interface SpecialEffectsControllerFactory {
    createController(param0: ViewGroup): SpecialEffectsController;
}
