import Effect from '../../kotlin/contracts/Effect';
import ConditionalEffect from '../../kotlin/contracts/ConditionalEffect';
import Class from '../../java/lang/Class';
export default interface SimpleEffect extends Effect {
    implies(param0: boolean): ConditionalEffect;
}
