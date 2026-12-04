import BigDecimal from '../../../java/math/BigDecimal';
import Class from '../../../java/lang/Class';
export default class Scale {
    public static class: Class<Scale>;
    public static byDouble(param0: number): Scale;
    public static none(): Scale;
    public static powerOfTen(param0: number): Scale;
    public static byBigDecimal(param0: BigDecimal): Scale;
    public static byDoubleAndPowerOfTen(param0: number, param1: number): Scale;
}
